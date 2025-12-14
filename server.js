// 简单的Node.js服务器示例，支持图片上传和API调用
// 运行方式: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const querystring = require('querystring');

const PORT = 3000;
const UPLOAD_DIR = 'uploads';

// 确保上传目录存在
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR);
}

// 模拟数据库（实际应用中应使用真实数据库）
let photoDatabase = [
    {
        id: 1,
        title: "山间日出",
        description: "清晨的第一缕阳光洒在山间，温暖而宁静",
        category: "nature",
        imageUrl: "/api/images/sunrise.jpg",
        date: "2025年5月",
        tags: ["自然", "日出", "山脉"]
    },
    {
        id: 2,
        title: "城市夜景",
        description: "都市的灯火在夜幕中闪烁，现代与繁华的交织",
        category: "urban",
        imageUrl: "/api/images/citynight.jpg",
        date: "2025年4月",
        tags: ["城市", "夜景", "建筑"]
    }
];

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    const pathname = parsedUrl.pathname;
    
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // API路由
    if (pathname === '/api/photos' && req.method === 'GET') {
        // 获取所有图片
        const query = querystring.parse(parsedUrl.query);
        const category = query.category;
        
        let photos = photoDatabase;
        if (category && category !== 'all') {
            photos = photoDatabase.filter(photo => photo.category === category);
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            success: true,
            data: photos,
            count: photos.length
        }));
        return;
    }
    
    if (pathname === '/api/photos' && req.method === 'POST') {
        // 上传新图片
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const photoData = JSON.parse(body);
                
                // 生成新ID
                const newId = photoDatabase.length > 0 
                    ? Math.max(...photoDatabase.map(p => p.id)) + 1 
                    : 1;
                
                // 在实际应用中，这里会处理文件上传
                // 现在我们只是模拟
                const newPhoto = {
                    id: newId,
                    title: photoData.title || '未命名图片',
                    description: photoData.description || '',
                    category: photoData.category || 'nature',
                    imageUrl: `/api/images/uploaded_${newId}.jpg`, // 模拟URL
                    date: photoData.date || new Date().toLocaleDateString('zh-CN'),
                    tags: photoData.tags || []
                };
                
                photoDatabase.push(newPhoto);
                
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: true,
                    message: '图片上传成功',
                    data: newPhoto
                }));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: false,
                    message: '请求数据格式错误'
                }));
            }
        });
        return;
    }
    
    if (pathname === '/api/unsplash/photos' && req.method === 'GET') {
        // 从Unsplash API获取图片（模拟）
        // 在实际应用中，这里会调用真实的Unsplash API
        const query = querystring.parse(parsedUrl.query);
        const category = query.category || 'nature';
        
        // 模拟Unsplash API响应
        const unsplashPhotos = [
            {
                id: 'unsplash_1',
                title: '美丽的风景',
                description: '来自Unsplash的美丽风景图片',
                category: category,
                imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
                date: '2025年1月',
                tags: ['Unsplash', category, '网络图片']
            },
            {
                id: 'unsplash_2',
                title: '城市风光',
                description: '来自Unsplash的城市风光图片',
                category: category,
                imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390',
                date: '2025年2月',
                tags: ['Unsplash', category, '网络图片']
            }
        ];
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            success: true,
            data: unsplashPhotos,
            source: 'Unsplash API (模拟)'
        }));
        return;
    }
    
    if (pathname === '/api/health' && req.method === 'GET') {
        // 健康检查
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            success: true,
            message: '摄影网站API服务器运行正常',
            timestamp: new Date().toISOString(),
            photoCount: photoDatabase.length
        }));
        return;
    }
    
    // 静态文件服务（简单版本）
    if (req.method === 'GET') {
        let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
        
        // 默认返回index.html
        if (pathname === '/' || !fs.existsSync(filePath)) {
            filePath = path.join(__dirname, 'index.html');
        }
        
        const ext = path.extname(filePath);
        const contentType = {
            '.html': 'text/html',
            '.css': 'text/css',
            '.js': 'text/javascript',
            '.json': 'application/json',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.gif': 'image/gif',
            '.svg': 'image/svg+xml'
        }[ext] || 'text/plain';
        
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end('文件未找到');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content);
            }
        });
        return;
    }
    
    // 404处理
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        success: false,
        message: 'API端点不存在'
    }));
});

server.listen(PORT, () => {
    console.log(`摄影网站服务器运行在 http://localhost:${PORT}`);
    console.log(`API端点:`);
    console.log(`  GET  /api/photos - 获取所有图片`);
    console.log(`  POST /api/photos - 上传新图片`);
    console.log(`  GET  /api/unsplash/photos - 从Unsplash获取图片`);
    console.log(`  GET  /api/health - 服务器健康检查`);
});

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n正在关闭服务器...');
    server.close(() => {
        console.log('服务器已关闭');
        process.exit(0);
    });
});
