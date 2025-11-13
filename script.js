class NameLearningTool {
    constructor() {
        this.contacts = [];
        this.currentIndex = 0;
        this.copyInterval = null;
        this.copyDelay = 100;
        this.isPaused = false;
        this.isRunning = false;
        this.isProcessing = false; // 防止重入
        this.clipboardPermissionGranted = false;

        // 设置全局引用，供手动复制对话框使用
        window.nameLearningTool = this;

        this.initializeElements();
        this.bindEvents();
    }

    /**
     * 检测是否为有效中文人名
     * 支持常见中文姓氏和名字模式，包括多字姓名
     */
    isValidChineseName(name) {
        if (!name || typeof name !== 'string') {
            return false;
        }

        // 清理姓名：去除前后空格、特殊符号、emoji等
        const cleanName = name.trim()
            .replace(/[^\u4e00-\u9fa5\u3400-\u4dbf\uf900-\ufaff]/g, ''); // 只保留中文字符

        if (cleanName.length < 2 || cleanName.length > 6) {
            return false;
        }

        // 常见中文姓氏列表（可根据需要扩展）
        const commonSurnames = [
            '王', '李', '张', '刘', '陈', '杨', '黄', '赵', '周', '吴',
            '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗',
            '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧',
            '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕',
            '苏', '卢', '蒋', '蔡', '贾', '丁', '魏', '薛', '叶', '阎',
            '杜', '钟', '汪', '田', '任', '姜', '范', '方', '石', '姚',
            '谭', '廖', '邹', '熊', '金', '陆', '郝', '孔', '白', '崔',
            '康', '毛', '邱', '秦', '江', '史', '顾', '侯', '邵', '孟',
            '龙', '万', '段', '漕', '钱', '汤', '尹', '黎', '易', '常',
            '武', '乔', '贺', '赖', '龚', '文', '庞', '樊', '兰', '殷',
            '施', '陶', '洪', '翟', '安', '颜', '倪', '严', '牛', '温',
            '芦', '季', '俞', '章', '鲁', '葛', '伍', '韦', '申', '尤',
            '毕', '聂', '丛', '焦', '向', '柳', '邢', '路', '岳', '齐',
            '沿', '莫', '师', '屈', '危', '江', '童', '颜', '郭', '濮',
            '阳', '柴', '翟', '晏', '连', '茹', '习', '宦', '艾', '鱼',
            '容', '向', '古', '易', '慎', '戈', '廖', '庚', '终', '暨',
            '居', '衡', '步', '都', '耿', '满', '弘', '匡', '国', '文',
            '寇', '广', '禄', '阙', '东', '欧', '殳', '沃', '利', '蔚',
            '越', '夔', '隆', '师', '巩', '厍', '聂', '晁', '勾', '敖',
            '融', '冷', '訾', '辛', '阚', '那', '简', '饶', '空', '曾',
            '毋', '沙', '乜', '养', '鞠', '须', '丰', '巢', '关', '蒯',
            '相', '查', '后', '荆', '红', '游', '竺', '权', '逮', '盍',
            '益', '桓', '公', '万', '俟', '司', '马', '上', '官', '欧',
            '阳', '夏', '侯', '诸', '葛', '闻', '人', '东', '方', '赫',
            '连', '皇', '甫', '尉', '迟', '公', '羊', '澹', '台', '公',
            '冶', '宗', '政', '濮', '阳', '淳', '于', '单', '于', '太',
            '叔', '申', '屠', '公', '孙', '仲', '孙', '轩', '辕', '令',
            '狐', '钟', '离', '宇', '文', '长', '孙', '慕', '容', '鲜',
            '于', '闾', '丘', '司', '徒', '司', '空', '亓', '官', '司',
            '寇', '仉', '督', '子', '车', '颛', '孙', '端', '木', '巫',
            '马', '公', '西', '漆', '雕', '乐', '正', '壤', '驷', '公',
            '良', '拓', '跋', '夹', '谷', '宰', '父', '谷', '梁', '晋',
            '楚', '闫', '法', '汝', '鄢', '涂', '钦', '段', '干', '百',
            '里', '东', '郭', '南', '门', '呼', '延', '归', '海', '羊',
            '舌', '微', '生', '岳', '帅', '缑', '亢', '况', '后', '有',
            '琴', '梁', '丘', '左', '丘', '东', '门', '西', '门', '商',
            '牟', '佘', '佴', '伯', '赏', '南', '宫', '墨', '哈', '谯',
            '笪', '年', '爱', '阳', '佟', '第', '五', '言', '福'
        ];

        // 检查是否以常见姓氏开头
        const firstChar = cleanName.charAt(0);
        const secondChar = cleanName.charAt(1);

        // 单字姓氏检测
        if (commonSurnames.includes(firstChar)) {
            return cleanName.length >= 2 && cleanName.length <= 4; // 姓名长度合理
        }

        // 双字姓氏检测（如：欧阳、司马等）
        const doubleSurnames = ['欧阳', '司马', '上官', '东方', '皇甫', '尉迟', '公羊', '澹台', '公孙', '仲孙',
                               '轩辕', '令狐', '钟离', '宇文', '慕容', '鲜于', '闾丘', '司徒', '司空', '亓官',
                               '司寇', '仉督', '子车', '颛孙', '端木', '巫马', '公西', '漆雕', '乐正'];

        const firstTwoChars = cleanName.substring(0, 2);
        if (doubleSurnames.includes(firstTwoChars)) {
            return cleanName.length >= 3 && cleanName.length <= 5; // 双字姓氏+名字长度合理
        }

        // 如果不是常见姓氏，检查是否全部为中文字符且长度合理
        // 可能是一些不太常见的姓氏
        if (/^[\u4e00-\u9fa5]+$/.test(cleanName) && cleanName.length >= 2 && cleanName.length <= 4) {
            return true;
        }

        return false;
    }

    /**
     * 从包含中英文混合的字符串中提取中文人名
     */
    extractChineseNames(text) {
        if (!text || typeof text !== 'string') {
            return [];
        }

        const names = [];

        // 分割文本为可能的名字片段
        // 支持各种分隔符：空格、逗号、分号等
        const segments = text.split(/[\s,;，；、\n\t]+/);

        for (const segment of segments) {
            const cleanSegment = segment.trim();
            if (cleanSegment && this.isValidChineseName(cleanSegment)) {
                names.push(cleanSegment);
            }
        }

        return names;
    }

    initializeElements() {
        // 上传相关元素
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');

        // 联系人显示元素
        this.contactsSection = document.getElementById('contactsSection');
        this.contactsList = document.getElementById('contactsList');
        this.contactCount = document.getElementById('contactCount');

        // 控制面板元素
        this.controlPanel = document.getElementById('controlPanel');
        this.intervalSlider = document.getElementById('intervalSlider');
        this.intervalValue = document.getElementById('intervalValue');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');

        // 进度显示元素
        this.currentProgress = document.getElementById('currentProgress');
        this.totalProgress = document.getElementById('totalProgress');
        this.currentName = document.getElementById('currentName');
        this.progressFill = document.getElementById('progressFill');

        // 状态提示元素
        this.statusMessage = document.getElementById('statusMessage');
    }

    bindEvents() {
        // 文件上传事件
        this.uploadArea.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));

        // 拖拽上传事件
        this.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadArea.classList.add('drag-over');
        });

        this.uploadArea.addEventListener('dragleave', () => {
            this.uploadArea.classList.remove('drag-over');
        });

        this.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadArea.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.processFile(files[0]);
            }
        });

        // 控制面板事件
        this.intervalSlider.addEventListener('input', (e) => {
            this.copyDelay = parseInt(e.target.value);
            this.intervalValue.textContent = this.copyDelay;
        });

        this.startBtn.addEventListener('click', () => this.startCopying());
        this.pauseBtn.addEventListener('click', () => this.pauseCopying());
        this.resetBtn.addEventListener('click', () => this.resetProcess());
    }

    async handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            await this.processFile(file);
        }
    }

    async processFile(file) {
        try {
            this.showStatus('正在读取文件...', 'info');

            const text = await this.readFile(file);
            const extension = file.name.split('.').pop().toLowerCase();

            if (extension === 'csv') {
                this.parseCSV(text);
            } else if (extension === 'txt') {
                this.parseTXT(text);
            } else if (extension === 'vcf') {
                this.parseVCF(text);
            } else {
                throw new Error('不支持的文件格式，请上传CSV、TXT或VCF文件');
            }

            this.displayContacts();
            this.showStatus(`成功加载 ${this.contacts.length} 个联系人`, 'success');

        } catch (error) {
            this.showStatus(`文件处理失败：${error.message}`, 'error');
        }
    }

    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = () => reject(new Error('文件读取失败'));
            reader.readAsText(file, 'UTF-8');
        });
    }

    parseCSV(text) {
        const lines = text.split('\n').filter(line => line.trim());
        this.contacts = [];

        lines.forEach((line, index) => {
            // 处理CSV格式，支持逗号分隔
            const fields = line.split(',').map(field => field.trim());
            if (fields.length > 0 && fields[0]) {
                const name = fields[0].replace(/['"]/g, ''); // 移除引号
                if (name) {
                    this.contacts.push({
                        name: name,
                        row: index + 1,
                        processed: false
                    });
                }
            }
        });

        if (this.contacts.length === 0) {
            throw new Error('CSV文件中没有找到有效的联系人姓名');
        }
    }

    parseTXT(text) {
        const lines = text.split('\n').filter(line => line.trim());
        this.contacts = [];

        lines.forEach((line, index) => {
            const name = line.trim();
            if (name) {
                this.contacts.push({
                    name: name,
                    row: index + 1,
                    processed: false
                });
            }
        });

        if (this.contacts.length === 0) {
            throw new Error('TXT文件中没有找到有效的联系人姓名');
        }
    }

    parseVCF(text) {
        this.contacts = [];

        try {
            // 更好的VCF分割方法：找到BEGIN:VCARD和END:VCARD之间的内容
            const vcardPattern = /BEGIN:VCARD[\s\S]*?END:VCARD/g;
            const matches = text.match(vcardPattern);

            if (!matches || matches.length === 0) {
                throw new Error('VCF文件格式不正确，未找到有效的VCard记录');
            }

            let contactIndex = 1;

            for (const vcardContent of matches) {
                // 解析每个联系人的信息
                const contact = this.parseVCardEntry(vcardContent, contactIndex);
                if (contact) {
                    this.contacts.push(contact);
                    contactIndex++;
                }
            }

            // 添加调试信息
            console.log(`总共解析了 ${matches.length} 个VCard记录，提取了 ${this.contacts.length} 个中文姓名`);

            if (this.contacts.length === 0) {
                throw new Error('VCF文件中没有找到有效的中文联系人姓名');
            }

        } catch (error) {
            throw new Error(`VCF文件解析失败：${error.message}`);
        }
    }

    /**
     * 解码QUOTED-PRINTABLE编码的文本
     */
    decodeQuotedPrintable(text) {
        if (!text) return '';

        try {
            // 先将十六进制序列转换为字节
            const bytes = [];
            let i = 0;

            while (i < text.length) {
                if (text[i] === '=' && i + 2 < text.length) {
                    const hex = text.substring(i + 1, i + 3);
                    if (/^[0-9A-Fa-f]{2}$/.test(hex)) {
                        bytes.push(parseInt(hex, 16));
                        i += 3;
                    } else {
                        // 无效的转义序列，保留原字符
                        bytes.push(text.charCodeAt(i));
                        i++;
                    }
                } else {
                    bytes.push(text.charCodeAt(i));
                    i++;
                }
            }

            // 将字节数组转换为UTF-8字符串
            return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
        } catch (error) {
            // 如果解码失败，回退到简单的方法
            return text.replace(/=([0-9A-Fa-f]{2})/g, (match, hex) => {
                return String.fromCharCode(parseInt(hex, 16));
            });
        }
    }

    parseVCardEntry(entry, index) {
        const lines = entry.split('\n').map(line => line.trim()).filter(line => line);
        let contactName = null;

        for (const line of lines) {
            // 解析FN (Formatted Name) 字段 - 支持QUOTED-PRINTABLE编码
            if (line.startsWith('FN:')) {
                let name = line.substring(3).trim();

                // 检查是否是QUOTED-PRINTABLE编码
                if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                    name = this.decodeQuotedPrintable(name);
                }

                const chineseNames = this.extractChineseNames(name);
                if (chineseNames.length > 0) {
                    contactName = chineseNames[0];
                    break;
                }
            }

            // 解析带属性的FN字段（如FN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:...）
            else if (line.startsWith('FN;')) {
                const colonIndex = line.indexOf(':');
                if (colonIndex !== -1) {
                    let name = line.substring(colonIndex + 1).trim();

                    // 如果是QUOTED-PRINTABLE编码，需要解码
                    if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                        name = this.decodeQuotedPrintable(name);
                    }

                    const chineseNames = this.extractChineseNames(name);
                    if (chineseNames.length > 0) {
                        contactName = chineseNames[0];
                        break;
                    }
                }
            }

            // 解析N (Name) 字段 - 支持QUOTED-PRINTABLE编码
            else if (line.startsWith('N:')) {
                let nameContent = line.substring(2).trim();

                // 检查是否是QUOTED-PRINTABLE编码
                if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                    nameContent = this.decodeQuotedPrintable(nameContent);
                }

                const nameParts = nameContent.split(';');
                if (nameParts.length >= 2) {
                    let surname = nameParts[0].trim();
                    let givenName = nameParts[1].trim();

                    // 如果是QUOTED-PRINTABLE编码，需要解码
                    if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                        surname = this.decodeQuotedPrintable(surname);
                        givenName = this.decodeQuotedPrintable(givenName);
                    }

                    if (surname && givenName) {
                        const fullName = surname + givenName;
                        if (this.isValidChineseName(fullName)) {
                            contactName = fullName;
                            break;
                        }
                    }

                    // 也支持只有名字的情况
                    if (givenName && this.isValidChineseName(givenName)) {
                        contactName = givenName;
                        break;
                    }

                    // 或者只有姓氏的情况
                    if (surname && this.isValidChineseName(surname)) {
                        contactName = surname;
                        break;
                    }
                }
            }

            // 解析带属性的N字段（如N;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:...）
            else if (line.startsWith('N;')) {
                const colonIndex = line.indexOf(':');
                if (colonIndex !== -1) {
                    let nameContent = line.substring(colonIndex + 1).trim();

                    // 如果是QUOTED-PRINTABLE编码，需要解码
                    if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                        nameContent = this.decodeQuotedPrintable(nameContent);
                    }

                    const nameParts = nameContent.split(';');
                    if (nameParts.length >= 2) {
                        const surname = nameParts[0].trim();
                        const givenName = nameParts[1].trim();

                        if (surname && givenName) {
                            const fullName = surname + givenName;
                            if (this.isValidChineseName(fullName)) {
                                contactName = fullName;
                                break;
                            }
                        }

                        // 也支持只有名字的情况
                        if (givenName && this.isValidChineseName(givenName)) {
                            contactName = givenName;
                            break;
                        }

                        // 或者只有姓氏的情况
                        if (surname && this.isValidChineseName(surname)) {
                            contactName = surname;
                            break;
                        }
                    }
                }
            }

            // 解析其他可能包含姓名的字段
            else if (line.startsWith('X-') || line.startsWith('NOTE:') || line.startsWith('ORG:')) {
                const colonIndex = line.indexOf(':');
                if (colonIndex !== -1) {
                    let content = line.substring(colonIndex + 1).trim();

                    // 如果是QUOTED-PRINTABLE编码，需要解码
                    if (line.includes('ENCODING=QUOTED-PRINTABLE')) {
                        content = this.decodeQuotedPrintable(content);
                    }

                    const chineseNames = this.extractChineseNames(content);
                    if (chineseNames.length > 0 && !contactName) {
                        contactName = chineseNames[0];
                    }
                }
            }
        }

        if (contactName) {
            console.log(`联系人 ${index}: 找到中文姓名 "${contactName}"`);
            return {
                name: contactName,
                row: index,
                processed: false
            };
        }

        console.log(`联系人 ${index}: 未找到有效中文姓名`);
        return null;
    }

    displayContacts() {
        this.contactCount.textContent = `(${this.contacts.length})`;
        this.contactsList.innerHTML = '';

        // 只显示前20个联系人，避免界面卡顿
        const displayCount = Math.min(this.contacts.length, 20);

        for (let i = 0; i < displayCount; i++) {
            const contact = this.contacts[i];
            const contactElement = document.createElement('div');
            contactElement.className = 'contact-item';
            contactElement.innerHTML = `
                <span class="contact-index">${i + 1}</span>
                <span class="contact-name">${this.escapeHtml(contact.name)}</span>
            `;
            this.contactsList.appendChild(contactElement);
        }

        if (this.contacts.length > 20) {
            const moreElement = document.createElement('div');
            moreElement.className = 'contact-item more-items';
            moreElement.innerHTML = `<span>... 还有 ${this.contacts.length - 20} 个联系人</span>`;
            this.contactsList.appendChild(moreElement);
        }

        this.contactsSection.style.display = 'block';
        this.controlPanel.style.display = 'block';
        this.totalProgress.textContent = this.contacts.length;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    async startCopying() {
        if (this.contacts.length === 0) {
            this.showStatus('没有可复制的联系人', 'error');
            return;
        }

        // 直接开始复制，不请求现代剪贴板API权限，避免权限弹窗
        this.isRunning = true;
        this.isPaused = false;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        this.intervalSlider.disabled = true;

        this.showStatus('开始复制联系人姓名（使用兼容模式）...', 'info');

        await this.copyNextName();
    }

    async copyNextName() {
        // 防止重入
        if (this.isProcessing) {
            return;
        }

        if (!this.isRunning || this.isPaused) {
            return;
        }

        if (this.currentIndex >= this.contacts.length) {
            this.completeProcess();
            return;
        }

        const contact = this.contacts[this.currentIndex];
        this.isProcessing = true;

        try {
            // 尝试复制，使用多种方法
            const copySuccess = await this.copyWithMultipleMethods(contact.name);

            if (copySuccess) {
                // 标记为已处理
                contact.processed = true;

                // 更新UI
                this.updateProgress(contact);

                // 使用用户设定的间隔时间
                await this.delay(this.copyDelay);

                // 继续下一个
                this.currentIndex++;
            } else {
                // 复制失败，跳过当前联系人
                this.showStatus(`复制"${contact.name}"失败，已跳过`, 'warning');
                this.currentIndex++;
            }

        } catch (error) {
            console.error('复制过程出错:', error);
            this.showStatus(`复制"${contact.name}"出错，已跳过`, 'warning');
            this.currentIndex++;
        } finally {
            this.isProcessing = false;

            // 继续下一个（使用setTimeout避免递归调用）
            if (this.isRunning && !this.isPaused) {
                setTimeout(() => this.copyNextName(), 10);
            }
        }
    }

    
    /**
     * 请求剪贴板权限
     */
    async requestClipboardPermission() {
        if (this.clipboardPermissionGranted) {
            return true;
        }

        try {
            // 尝试读取剪贴板来触发权限请求
            await navigator.clipboard.readText();
            this.clipboardPermissionGranted = true;
            return true;
        } catch (error) {
            // 如果没有权限，尝试写入一个测试文本来触发权限请求
            try {
                await navigator.clipboard.writeText('测试');
                this.clipboardPermissionGranted = true;
                return true;
            } catch (writeError) {
                console.warn('无法获取剪贴板权限，将使用降级方案');
                return false;
            }
        }
    }

    /**
     * 使用多种方法尝试复制到剪贴板
     */
    async copyWithMultipleMethods(text) {
        console.log('尝试复制:', text);

        // 方法1：尝试现代剪贴板API
        if (navigator.clipboard && navigator.permissions) {
            try {
                await navigator.clipboard.writeText(text);
                console.log('✅ 现代剪贴板API成功');
                return true;
            } catch (error) {
                console.log('现代剪贴板API失败:', error.message);
            }
        }

        // 方法2：改进的execCommand
        if (await this.copyWithExecCommand(text)) {
            console.log('✅ execCommand成功');
            return true;
        }

        // 方法3：原始execCommand尝试
        if (await this.copyWithBasicExecCommand(text)) {
            console.log('✅ 基础execCommand成功');
            return true;
        }

        // 方法4：点击复制法
        if (await this.copyWithClickMethod(text)) {
            console.log('✅ 点击复制法成功');
            return true;
        }

        console.log('❌ 所有复制方法都失败了');
        return false;
    }

    /**
     * 改进的execCommand复制
     */
    async copyWithExecCommand(text) {
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 100px;
                height: 50px;
                opacity: 0.01;
                border: none;
                outline: none;
                background: white;
                color: white;
                font-size: 16px;
                z-index: 999999;
                padding: 5px;
            `;

            document.body.appendChild(textArea);

            // 强制获取焦点
            textArea.focus();
            textArea.select();
            textArea.setSelectionRange(0, text.length);

            // 确保可见但几乎透明
            await new Promise(resolve => setTimeout(resolve, 10));

            const success = document.execCommand('copy');
            document.body.removeChild(textArea);

            return success;
        } catch (error) {
            return false;
        }
    }

    /**
     * 基础execCommand复制
     */
    async copyWithBasicExecCommand(text) {
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'absolute';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();

            const success = document.execCommand('copy');
            document.body.removeChild(textArea);

            return success;
        } catch (error) {
            return false;
        }
    }

    /**
     * 点击复制法
     */
    async copyWithClickMethod(text) {
        try {
            // 创建一个临时的可点击元素
            const tempDiv = document.createElement('div');
            tempDiv.textContent = text;
            tempDiv.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                border: 1px solid #ccc;
                padding: 10px;
                font-size: 16px;
                z-index: 999999;
                cursor: pointer;
                user-select: all;
            `;

            document.body.appendChild(tempDiv);

            // 模拟用户选择和复制
            const range = document.createRange();
            range.selectNodeContents(tempDiv);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);

            // 模拟Ctrl+C
            const event = new KeyboardEvent('keydown', {
                key: 'c',
                ctrlKey: true,
                code: 'KeyC'
            });

            document.dispatchEvent(event);

            await new Promise(resolve => setTimeout(resolve, 10));

            const success = document.execCommand('copy');
            document.body.removeChild(tempDiv);

            return success;
        } catch (error) {
            return false;
        }
    }

    async copyToClipboard(text) {
        // 简单包装，保持兼容性
        return await this.copyWithMultipleMethods(text);
    }

    /**
     * 显示手动复制备选方案
     */
    showManualCopyFallback(text) {
        // 移除已存在的手动复制对话框
        const existingDialog = document.querySelector('.manual-copy-dialog');
        if (existingDialog) {
            existingDialog.remove();
        }

        const dialog = document.createElement('div');
        dialog.className = 'manual-copy-dialog';
        dialog.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            border: 2px solid #667eea;
            border-radius: 12px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 400px;
            text-align: center;
        `;

        dialog.innerHTML = `
            <h3 style="color: #2c3e50; margin-bottom: 15px;">复制遇到困难</h3>
            <p style="color: #555; margin-bottom: 20px;">请手动复制以下姓名，或点击"跳过"继续：</p>
            <div style="
                background: #f8f9fa;
                border: 1px solid #ddd;
                border-radius: 8px;
                padding: 15px;
                margin: 20px 0;
                font-size: 18px;
                font-weight: 600;
                color: #2c3e50;
                cursor: pointer;
                user-select: all;
            " onclick="document.execCommand('copy'); this.style.background='#d1e7dd';">
                ${text}
            </div>
            <button onclick="this.parentElement.remove(); window.nameLearningTool.resumeAfterManualCopy();" style="
                background: #28a745;
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                margin-right: 10px;
            ">已复制，继续</button>
            <button onclick="this.parentElement.remove(); window.nameLearningTool.skipCurrentAndContinue();" style="
                background: #ffc107;
                color: #212529;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
            ">跳过</button>
        `;

        document.body.appendChild(dialog);

        // 自动选择文本
        setTimeout(() => {
            const textElement = dialog.querySelector('div[onclick]');
            if (textElement) {
                const range = document.createRange();
                range.selectNodeContents(textElement);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            }
        }, 100);
    }

    /**
     * 手动复制后继续复制流程
     */
    resumeAfterManualCopy() {
        this.showStatus('继续复制流程...', 'info');
        // 清除处理状态，继续下一个
        this.isProcessing = false;
        setTimeout(() => this.copyNextName(), 100);
    }

    /**
     * 跳过当前联系人，继续下一个
     */
    skipCurrentAndContinue() {
        this.showStatus('跳过当前联系人，继续...', 'info');
        this.currentIndex++;
        this.isProcessing = false;
        setTimeout(() => this.copyNextName(), 100);
    }

    updateProgress(contact) {
        this.currentProgress.textContent = this.currentIndex + 1;
        this.currentName.textContent = contact.name;

        const progressPercent = ((this.currentIndex + 1) / this.contacts.length) * 100;
        this.progressFill.style.width = `${progressPercent}%`;

        // 更新联系人列表中的当前项状态
        if (this.currentIndex < 20) {
            const contactItems = this.contactsList.querySelectorAll('.contact-item');
            const currentItem = contactItems[this.currentIndex];
            if (currentItem && !currentItem.classList.contains('more-items')) {
                currentItem.classList.add('processing');
                setTimeout(() => {
                    currentItem.classList.remove('processing');
                    currentItem.classList.add('processed');
                }, this.copyDelay / 2);
            }
        }
    }

    pauseCopying() {
        this.isPaused = true;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.startBtn.textContent = '继续复制';
        this.showStatus('复制已暂停', 'warning');
    }

    resetProcess() {
        this.isRunning = false;
        this.isPaused = false;
        this.currentIndex = 0;
        // 注意：不清除剪贴板权限状态，避免重复请求权限

        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.startBtn.textContent = '开始复制';
        this.intervalSlider.disabled = false;

        // 重置进度显示
        this.currentProgress.textContent = '0';
        this.currentName.textContent = '-';
        this.progressFill.style.width = '0%';

        // 重置联系人状态
        this.contacts.forEach(contact => contact.processed = false);
        const processedItems = this.contactsList.querySelectorAll('.processed, .processing');
        processedItems.forEach(item => item.classList.remove('processed', 'processing'));

        this.showStatus('已重置，可以重新开始', 'info');
    }

    completeProcess() {
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.intervalSlider.disabled = false;
        this.startBtn.textContent = '开始复制';

        this.showStatus(`所有联系人姓名已完成复制！共处理 ${this.contacts.length} 个联系人`, 'success');

        // 标记所有联系人为已处理
        const allItems = this.contactsList.querySelectorAll('.contact-item');
        allItems.forEach((item, index) => {
            if (!item.classList.contains('more-items') && index < this.contacts.length) {
                item.classList.add('processed');
            }
        });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    showStatus(message, type = 'info') {
        this.statusMessage.textContent = message;
        this.statusMessage.className = `status-message status-${type}`;

        // 自动隐藏成功和普通信息提示
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                if (this.statusMessage.textContent === message) {
                    this.statusMessage.textContent = '';
                    this.statusMessage.className = 'status-message';
                }
            }, 5000);
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new NameLearningTool();
});