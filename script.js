// 摄影图片数据（初始数据，当API不可用时使用）
let photoData = [];
const defaultPhotoData = [
    {
        id: 1,
        title: "山间日出",
        description: "清晨的第一缕阳光洒在山间，温暖而宁静",
        category: "nature",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        date: "2025年5月",
        tags: ["自然", "日出", "山脉"]
    },
    {
        id: 2,
        title: "城市夜景",
        description: "都市的灯火在夜幕中闪烁，现代与繁华的交织",
        category: "urban",
        imageUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
        date: "2025年4月",
        tags: ["城市", "夜景", "建筑"]
    },
    {
        id: 3,
        title: "人像特写",
        description: "捕捉人物最真实的情感瞬间",
        category: "portrait",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        date: "2025年6月",
        tags: ["人像", "特写", "情感"]
    },
    {
        id: 4,
        title: "森林深处",
        description: "阳光透过树叶的缝隙，营造出神秘的光影效果",
        category: "nature",
        imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b",
        date: "2025年3月",
        tags: ["森林", "自然", "光影"]
    },
    {
        id: 5,
        title: "现代建筑",
        description: "几何线条与光影的完美结合",
        category: "urban",
        imageUrl: "https://images.unsplash.com/photo-1487956382158-bb926046304a",
        date: "2025年2月",
        tags: ["建筑", "现代", "几何"]
    },
    {
        id: 6,
        title: "微笑瞬间",
        description: "自然光下捕捉到的真挚笑容",
        category: "portrait",
        imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786",
        date: "2025年7月",
        tags: ["微笑", "自然光", "人像"]
    },
    {
        id: 7,
        title: "微距花卉",
        description: "花朵的细节之美，每一片花瓣都独一无二",
        category: "macro",
        imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
        date: "2025年5月",
        tags: ["花卉", "微距", "细节"]
    },
    {
        id: 8,
        title: "海边日落",
        description: "夕阳将海面染成金色，宁静而壮丽",
        category: "nature",
        imageUrl: "https://images.unsplash.com/photo-1505142468610-359e7d316be0",
        date: "2025年8月",
        tags: ["海边", "日落", "自然"]
    },
    {
        id: 9,
        title: "都市街拍",
        description: "捕捉城市生活中的瞬间故事",
        category: "urban",
        imageUrl: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c",
        date: "2025年6月",
        tags: ["街拍", "城市", "生活"]
    },
    {
        id: 10,
        title: "眼神交流",
        description: "通过眼神传递深刻情感",
        category: "portrait",
        imageUrl: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43",
        date: "2025年4月",
        tags: ["眼神", "情感", "人像"]
    },
    {
        id: 11,
        title: "露珠微距",
        description: "清晨露珠在叶片上的晶莹剔透",
        category: "macro",
        imageUrl: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
        date: "2025年7月",
        tags: ["露珠", "微距", "自然"]
    },
    {
        id: 12,
        title: "雪山巅峰",
        description: "高海拔雪山的壮丽景色",
        category: "nature",
        imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        date: "2025年1月",
        tags: ["雪山", "山脉", "壮丽"]
    }
];

// 全局变量
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 6;
let useNetworkAPI = false; // 是否使用网络API
const API_BASE_URL = 'http://localhost:3000'; // Node.js服务器地址

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    checkNetworkConnection();
    setupEventListeners();
    setupModal();
    setupUploadModal();
    addNetworkToggle();
});

// 初始化主题
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', toggleTheme);
}

// 切换主题
function toggleTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const isDark = document.body.classList.toggle('dark-theme');
    
    if (isDark) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
}

// 渲染图片画廊
function renderGallery(filter = currentFilter) {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    // 筛选图片
    const filteredPhotos = filter === 'all' 
        ? photoData 
        : photoData.filter(photo => photo.category === filter);
    
    // 计算当前页的图片
    const startIndex = 0;
    const endIndex = currentPage * itemsPerPage;
    const photosToShow = filteredPhotos.slice(startIndex, endIndex);
    
    // 清空画廊
    galleryGrid.innerHTML = '';
    
    // 添加图片到画廊
    photosToShow.forEach(photo => {
        const photoElement = createPhotoElement(photo);
        galleryGrid.appendChild(photoElement);
    });
    
    // 更新加载更多按钮状态
    updateLoadMoreButton(filteredPhotos.length);
}

// 创建图片元素
function createPhotoElement(photo) {
    const photoDiv = document.createElement('div');
    photoDiv.className = 'gallery-item';
    photoDiv.setAttribute('data-category', photo.category);
    photoDiv.setAttribute('data-id', photo.id);
    
    photoDiv.innerHTML = `
        <img src="${photo.imageUrl}" alt="${photo.title}" class="gallery-img">
        <div class="image-details">
            <h3>${photo.title}</h3>
            <p>${photo.description}</p>
            <p class="image-date">${photo.date}</p>
            <div class="image-tags">
                ${photo.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;
    
    // 添加点击事件
    photoDiv.addEventListener('click', () => openModal(photo));
    
    return photoDiv;
}

// 更新加载更多按钮
function updateLoadMoreButton(totalItems) {
    const loadMoreBtn = document.getElementById('loadMore');
    if (!loadMoreBtn) return;
    
    const itemsShown = Math.min(currentPage * itemsPerPage, totalItems);
    
    if (itemsShown >= totalItems) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-block';
        loadMoreBtn.textContent = `加载更多 (${itemsShown}/${totalItems})`;
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 筛选按钮
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 更新活动按钮
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 更新筛选器并重新渲染
            currentFilter = this.getAttribute('data-filter');
            currentPage = 1;
            renderGallery(currentFilter);
            
            // 滚动到画廊区域
            document.getElementById('gallery').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // 加载更多按钮
    const loadMoreBtn = document.getElementById('loadMore');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            currentPage++;
            renderGallery(currentFilter);
        });
    }
    
    // 联系表单提交
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(this);
            const name = formData.get('name') || this.querySelector('input[type="text"]').value;
            const email = formData.get('email') || this.querySelector('input[type="email"]').value;
            const message = formData.get('message') || this.querySelector('textarea').value;
            
            // 简单验证
            if (!name || !email || !message) {
                alert('请填写所有必填字段！');
                return;
            }
            
            // 模拟提交成功
            alert('感谢您的留言！我们会尽快与您联系。');
            this.reset();
        });
    }
    
    // 导航链接平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 设置模态框
function setupModal() {
    const modal = document.getElementById('imageModal');
    const closeModal = document.querySelector('.close-modal');
    
    if (!modal || !closeModal) return;
    
    // 点击关闭按钮
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // 点击模态框背景关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// 打开模态框
function openModal(photo) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const imageTitle = document.getElementById('imageTitle');
    const imageDesc = document.getElementById('imageDesc');
    const imageDate = document.getElementById('imageDate');
    
    if (!modal || !modalImage) return;
    
    // 设置图片和信息
    modalImage.src = photo.imageUrl;
    modalImage.alt = photo.title;
    
    if (imageTitle) imageTitle.textContent = photo.title;
    if (imageDesc) imageDesc.textContent = photo.description;
    if (imageDate) imageDate.textContent = `拍摄时间: ${photo.date}`;
    
    // 显示模态框
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 图片懒加载（简单实现）
function initializeLazyLoading() {
    const images = document.querySelectorAll('.gallery-img');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px',
        threshold: 0.1
    });
    
    images.forEach(img => observer.observe(img));
}

// 窗口大小调整时更新布局
window.addEventListener('resize', debounce(() => {
    // 如果需要，可以添加响应式调整
}, 250));

// 设置上传模态框
function setupUploadModal() {
    const uploadModal = document.getElementById('uploadModal');
    const closeUploadModal = document.querySelector('.close-upload-modal');
    const uploadLinks = document.querySelectorAll('.upload-link');
    const cancelUploadBtn = document.getElementById('cancelUpload');
    const uploadForm = document.getElementById('uploadForm');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('imageFile');
    const filePreview = document.getElementById('filePreview');
    const uploadCategoryLabel = document.getElementById('uploadCategoryLabel');
    
    if (!uploadModal) return;
    
    // 映射分类标签
    const categoryLabels = {
        'nature': '自然风光',
        'portrait': '人像摄影',
        'urban': '城市建筑',
        'macro': '微距摄影'
    };
    
    // 点击上传链接
    uploadLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            // 设置分类标签
            if (categoryLabels[category]) {
                uploadCategoryLabel.textContent = categoryLabels[category];
                uploadForm.setAttribute('data-category', category);
            }
            
            // 重置表单
            uploadForm.reset();
            filePreview.innerHTML = '';
            
            // 显示上传模态框
            uploadModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // 关闭上传模态框
    closeUploadModal.addEventListener('click', () => {
        uploadModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // 取消上传
    if (cancelUploadBtn) {
        cancelUploadBtn.addEventListener('click', () => {
            uploadModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // 点击模态框背景关闭
    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            uploadModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && uploadModal.style.display === 'flex') {
            uploadModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // 文件选择预览
    if (fileInput && filePreview) {
        fileInput.addEventListener('change', function(e) {
            const file = this.files[0];
            if (file) {
                // 验证文件类型
                const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
                if (!validTypes.includes(file.type)) {
                    alert('请选择有效的图片文件 (JPG, PNG, GIF)');
                    this.value = '';
                    filePreview.innerHTML = '';
                    return;
                }
                
                // 验证文件大小 (5MB)
                if (file.size > 5 * 1024 * 1024) {
                    alert('文件大小不能超过5MB');
                    this.value = '';
                    filePreview.innerHTML = '';
                    return;
                }
                
                // 创建预览
                const reader = new FileReader();
                reader.onload = function(e) {
                    filePreview.innerHTML = `
                        <img src="${e.target.result}" alt="预览">
                        <p>${file.name} (${(file.size / 1024).toFixed(1)} KB)</p>
                    `;
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // 拖拽上传
    if (fileUploadArea) {
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.style.borderColor = 'var(--secondary-color)';
            fileUploadArea.style.backgroundColor = 'rgba(74, 111, 165, 0.15)';
        });
        
        fileUploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            fileUploadArea.style.borderColor = 'var(--primary-color)';
            fileUploadArea.style.backgroundColor = 'rgba(74, 111, 165, 0.05)';
        });
        
        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.style.borderColor = 'var(--primary-color)';
            fileUploadArea.style.backgroundColor = 'rgba(74, 111, 165, 0.05)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                
                // 验证文件类型
                const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
                if (!validTypes.includes(file.type)) {
                    alert('请拖拽有效的图片文件 (JPG, PNG, GIF)');
                    return;
                }
                
                // 验证文件大小
                if (file.size > 5 * 1024 * 1024) {
                    alert('文件大小不能超过5MB');
                    return;
                }
                
                // 设置文件输入
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                fileInput.files = dataTransfer.files;
                
                // 触发change事件
                fileInput.dispatchEvent(new Event('change'));
            }
        });
    }
    
    // 表单提交
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('imageTitleInput').value.trim();
            const description = document.getElementById('imageDescription').value.trim();
            const tags = document.getElementById('imageTags').value.trim();
            const dateInput = document.getElementById('imageDateInput').value;
            const file = document.getElementById('imageFile').files[0];
            const category = this.getAttribute('data-category');
            
            // 验证必填字段
            if (!title || !description || !dateInput || !file) {
                alert('请填写所有必填字段并选择图片文件');
                return;
            }
            
            // 格式化日期
            const dateObj = new Date(dateInput + '-01');
            const year = dateObj.getFullYear();
            const month = dateObj.getMonth() + 1;
            const formattedDate = `${year}年${month}月`;
            
            // 处理标签
            const tagArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
            
            // 模拟上传过程
            const uploadBtn = this.querySelector('.btn-upload');
            const originalText = uploadBtn.textContent;
            uploadBtn.textContent = '上传中...';
            uploadBtn.disabled = true;
            
            // 模拟网络延迟
            setTimeout(() => {
                // 创建新的图片数据（模拟添加到相册）
                const newPhoto = {
                    id: photoData.length + 1,
                    title: title,
                    description: description,
                    category: category,
                    imageUrl: URL.createObjectURL(file), // 本地预览URL
                    date: formattedDate,
                    tags: tagArray.length > 0 ? tagArray : ['新上传']
                };
                
                // 添加到图片数据（在实际应用中，这里会发送到服务器）
                photoData.unshift(newPhoto);
                
                // 重新渲染画廊
                currentPage = 1;
                renderGallery(currentFilter);
                
                // 显示成功消息
                alert('图片上传成功！已添加到对应分类中。');
                
                // 重置表单和模态框
                uploadForm.reset();
                filePreview.innerHTML = '';
                uploadModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // 恢复按钮状态
                uploadBtn.textContent = originalText;
                uploadBtn.disabled = false;
                
                // 滚动到画廊顶部
                document.getElementById('gallery').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
            }, 1500);
        });
    }
}

// 检查网络连接
function checkNetworkConnection() {
    // 首先使用默认数据
    photoData = [...defaultPhotoData];
    renderGallery();
    
    // 然后尝试连接API服务器
    fetch(`${API_BASE_URL}/api/health`, { 
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('网络连接失败');
    })
    .then(data => {
        console.log('API服务器连接成功:', data.message);
        useNetworkAPI = true;
        updateNetworkStatus(true);
        
        // 从服务器获取图片数据
        return fetch(`${API_BASE_URL}/api/photos`, {
            method: 'GET',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json'
            }
        });
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('获取数据失败');
    })
    .then(data => {
        if (data.success && data.data.length > 0) {
            // 使用服务器数据
            photoData = data.data;
            console.log(`从服务器加载了${photoData.length}张图片`);
        } else {
            // 服务器没有数据，使用默认数据
            photoData = [...defaultPhotoData];
            console.log('服务器没有数据，使用默认数据');
        }
        renderGallery();
    })
    .catch(error => {
        console.log('使用离线模式:', error.message);
        useNetworkAPI = false;
        updateNetworkStatus(false);
        // 已经使用默认数据
    });
}

// 更新网络状态显示
function updateNetworkStatus(isConnected) {
    const networkIndicator = document.getElementById('networkIndicator');
    const networkStatusText = document.getElementById('networkStatusText');
    
    if (networkIndicator && networkStatusText) {
        if (isConnected) {
            networkIndicator.className = 'network-indicator connected';
            networkIndicator.innerHTML = '<i class="fas fa-wifi"></i>';
            networkStatusText.textContent = '已联网';
            networkStatusText.className = 'network-status connected';
        } else {
            networkIndicator.className = 'network-indicator disconnected';
            networkIndicator.innerHTML = '<i class="fas fa-cloud"></i>';
            networkStatusText.textContent = '离线模式';
            networkStatusText.className = 'network-status disconnected';
        }
    }
}

// 添加网络切换按钮
function addNetworkToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const networkToggle = document.createElement('button');
    networkToggle.className = 'network-toggle';
    networkToggle.id = 'networkToggle';
    networkToggle.innerHTML = '<i class="fas fa-wifi"></i>';
    networkToggle.title = '切换网络模式';
    
    // 插入到主题切换按钮旁边
    themeToggle.parentNode.insertBefore(networkToggle, themeToggle.nextSibling);
    
    // 创建网络状态文本
    const networkStatus = document.createElement('span');
    networkStatus.className = 'network-status';
    networkStatus.id = 'networkStatusText';
    networkStatus.textContent = '检查中...';
    
    networkToggle.parentNode.insertBefore(networkStatus, networkToggle.nextSibling);
    
    // 创建网络指示器
    const networkIndicator = document.createElement('span');
    networkIndicator.className = 'network-indicator';
    networkIndicator.id = 'networkIndicator';
    networkIndicator.innerHTML = '<i class="fas fa-sync fa-spin"></i>';
    
    networkStatus.parentNode.insertBefore(networkIndicator, networkStatus);
    
    // 网络切换点击事件
    networkToggle.addEventListener('click', function() {
        if (useNetworkAPI) {
            // 切换到离线模式
            useNetworkAPI = false;
            photoData = [...defaultPhotoData];
            updateNetworkStatus(false);
            alert('已切换到离线模式，使用本地数据。');
        } else {
            // 尝试切换到在线模式
            useNetworkAPI = true;
            updateNetworkStatus(true);
            checkNetworkConnection();
            alert('正在尝试连接到服务器...');
        }
        renderGallery();
    });
    
    // 初始状态
    updateNetworkStatus(useNetworkAPI);
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
