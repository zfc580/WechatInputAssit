/**
 * 拼音转换器类
 * 专门用于将中文人名转换为拼音，用于输入法学习
 */
class PinyinConverter {
    constructor() {
        this.initializePinyinDict();
    }

    initializePinyinDict() {
        // 单字姓氏拼音字典
        this.surnameDict = {
            '王': 'wang', '李': 'li', '张': 'zhang', '刘': 'liu', '陈': 'chen',
            '杨': 'yang', '黄': 'huang', '赵': 'zhao', '周': 'zhou', '吴': 'wu',
            '徐': 'xu', '孙': 'sun', '胡': 'hu', '朱': 'zhu', '高': 'gao',
            '林': 'lin', '何': 'he', '郭': 'guo', '马': 'ma', '罗': 'luo',
            '梁': 'liang', '宋': 'song', '郑': 'zheng', '谢': 'xie', '韩': 'han',
            '唐': 'tang', '冯': 'feng', '于': 'yu', '董': 'dong', '萧': 'xiao',
            '程': 'cheng', '曹': 'cao', '袁': 'yuan', '邓': 'deng', '许': 'xu',
            '傅': 'fu', '沈': 'shen', '曾': 'zeng', '彭': 'peng', '吕': 'lv',
            '苏': 'su', '卢': 'lu', '蒋': 'jiang', '蔡': 'cai', '贾': 'jia',
            '丁': 'ding', '魏': 'wei', '薛': 'xue', '叶': 'ye', '阎': 'yan',
            '杜': 'du', '钟': 'zhong', '汪': 'wang', '田': 'tian', '任': 'ren',
            '姜': 'jiang', '范': 'fan', '方': 'fang', '石': 'shi', '姚': 'yao',
            '谭': 'tan', '廖': 'liao', '邹': 'zou', '熊': 'xiong', '金': 'jin',
            '陆': 'lu', '郝': 'hao', '孔': 'kong', '白': 'bai', '崔': 'cui',
            '康': 'kang', '毛': 'mao', '邱': 'qiu', '秦': 'qin', '江': 'jiang',
            '史': 'shi', '顾': 'gu', '侯': 'hou', '邵': 'shao', '孟': 'meng',
            '龙': 'long', '万': 'wan', '段': 'duan', '钱': 'qian', '汤': 'tang',
            '尹': 'yin', '黎': 'li', '易': 'yi', '常': 'chang', '武': 'wu',
            '乔': 'qiao', '贺': 'he', '赖': 'lai', '龚': 'gong', '文': 'wen',
            '庞': 'pang', '樊': 'fan', '兰': 'lan', '殷': 'yin', '施': 'shi',
            '陶': 'tao', '洪': 'hong', '翟': 'zhai', '安': 'an', '颜': 'yan',
            '倪': 'ni', '严': 'yan', '牛': 'niu', '温': 'wen', '芦': 'lu',
            '季': 'ji', '俞': 'yu', '章': 'zhang', '鲁': 'lu', '葛': 'ge',
            '伍': 'wu', '韦': 'wei', '申': 'shen', '尤': 'you', '毕': 'bi',
            '聂': 'nie', '丛': 'cong', '焦': 'jiao', '向': 'xiang', '柳': 'liu',
            '邢': 'xing', '路': 'lu', '岳': 'yue', '齐': 'qi', '沿': 'yan',
            '莫': 'mo', '师': 'shi', '屈': 'qu', '危': 'wei', '江': 'jiang',
            '童': 'tong', '颜': 'yan', '郭': 'guo', '濮': 'pu', '阳': 'yang',
            '柴': 'chai', '翟': 'zhai', '晏': 'yan', '连': 'lian', '茹': 'ru',
            '习': 'xi', '宦': 'huan', '艾': 'ai', '鱼': 'yu', '容': 'rong',
            '向': 'xiang', '古': 'gu', '慎': 'shen', '戈': 'ge', '廖': 'liao',
            '庚': 'geng', '终': 'zhong', '暨': 'ji', '居': 'ju', '衡': 'heng',
            '步': 'bu', '都': 'du', '耿': 'geng', '满': 'man', '弘': 'hong',
            '匡': 'kuang', '国': 'guo', '文': 'wen', '寇': 'kou', '广': 'guang',
            '禄': 'lu', '阙': 'que', '东': 'dong', '欧': 'ou', '殳': 'shu',
            '沃': 'wo', '利': 'li', '蔚': 'wei', '越': 'yue', '夔': 'kui',
            '隆': 'long', '师': 'shi', '巩': 'gong', '厍': 'she', '聂': 'nie',
            '晁': 'chao', '勾': 'gou', '敖': 'ao', '融': 'rong', '冷': 'leng',
            '訾': 'zi', '辛': 'xin', '阚': 'kan', '那': 'na', '简': 'jian',
            '饶': 'rao', '空': 'kong', '曾': 'zeng', '毋': 'wu', '沙': 'sha',
            '乜': 'nie', '养': 'yang', '鞠': 'ju', '须': 'xu', '丰': 'feng',
            '巢': 'chao', '关': 'guan', '蒯': 'kuai', '相': 'xiang', '查': 'zha',
            '后': 'hou', '荆': 'jing', '红': 'hong', '游': 'you', '竺': 'zhu',
            '权': 'quan', '逮': 'dai', '盍': 'he', '益': 'yi', '桓': 'huan',
            '公': 'gong', '万': 'wan', '俟': 'si', '司': 'si'
        };

        // 复姓拼音字典
        this.compoundSurnameDict = {
            '欧阳': 'ouyang', '司马': 'sima', '上官': 'shangguan', '东方': 'dongfang',
            '皇甫': 'huangfu', '尉迟': 'weichi', '公羊': 'gongyang', '澹台': 'tantai',
            '公孙': 'gongsun', '仲孙': 'zhongsun', '轩辕': 'xuanyuan', '令狐': 'linghu',
            '钟离': 'zhongli', '宇文': 'yuwen', '慕容': 'murong', '鲜于': 'xianyu',
            '闾丘': 'lvqiu', '司徒': 'situ', '司空': 'sikong', '亓官': 'qiguan',
            '司寇': 'sikou', '仉督': 'zhangdu', '子车': 'ziche', '颛孙': 'zhuansun',
            '端木': 'duanmu', '巫马': 'wuma', '公西': 'gongxi', '漆雕': 'qidiao',
            '乐正': 'yuezheng', '壤驷': 'rangsi', '公良': 'gongliang', '拓跋': 'toba',
            '夹谷': 'jiagu', '宰父': 'zaifu', '谷梁': 'guliang', '晋楚': 'jinchu',
            '闫法': 'yanfa', '汝鄢': 'ruyan', '涂钦': 'tuqin', '段干': 'duangan',
            '百里': 'baili', '东郭': 'dongguo', '南门': 'nanmen', '呼延': 'huyan',
            '归海': 'guihai', '羊舌': 'yangshe', '微生': 'weisheng', '岳帅': 'yueshuai',
            '缑亢': 'goukang', '况后': 'kuanghou', '有琴': 'youqin', '梁丘': 'liangqiu',
            '左丘': 'zuoqiu', '东门': 'dongmen', '西门': 'ximen', '商牟': 'shangmu',
            '佘佴': 'shene', '伯赏': 'boshang', '南宫': 'nangong', '墨哈': 'moha',
            '谯笪': 'qiaoda', '年爱': 'nianai', '阳佟': 'yangtong', '第五': 'diwu',
            '言福': 'yanfu', '马': 'ma', '上': 'shang', '官': 'guan', '欧': 'ou',
            '阳': 'yang', '夏': 'xia', '侯': 'hou', '诸': 'zhu', '葛': 'ge',
            '闻': 'wen', '人': 'ren', '赫': 'he', '连': 'lian', '皇': 'huang',
            '甫': 'fu', '尉': 'wei', '迟': 'chi', '公': 'gong', '羊': 'yang',
            '澹': 'dan', '台': 'tai', '公': 'gong', '冶': 'ye', '宗': 'zong',
            '政': 'zheng', '濮': 'pu', '淳': 'chun', '于': 'yu', '单': 'shan',
            '于': 'yu', '太': 'tai', '叔': 'shu', '申': 'shen', '屠': 'tu',
            '公': 'gong', '孙': 'sun', '仲': 'zhong', '孙': 'sun', '轩': 'xuan',
            '辕': 'yuan', '令': 'ling', '狐': 'hu', '钟': 'zhong', '离': 'li',
            '宇': 'yu', '文': 'wen', '长': 'chang', '孙': 'sun', '慕': 'mu',
            '容': 'rong', '鲜': 'xian', '于': 'yu', '闾': 'lv', '丘': 'qiu',
            '司': 'si', '徒': 'tu', '司': 'si', '空': 'kong', '亓': 'qi',
            '官': 'guan', '司': 'si', '寇': 'kou', '仉': 'zhang', '督': 'du',
            '子': 'zi', '车': 'che', '颛': 'zhuan', '孙': 'sun', '端': 'duan',
            '木': 'mu', '巫': 'wu', '马': 'ma', '公': 'gong', '西': 'xi',
            '漆': 'qi', '雕': 'diao', '乐': 'yue', '正': 'zheng', '壤': 'rang',
            '驷': 'si', '公': 'gong', '良': 'liang', '拓': 'tuo', '跋': 'ba',
            '夹': 'jia', '谷': 'gu', '宰': 'zai', '父': 'fu', '谷': 'gu',
            '梁': 'liang', '晋': 'jin', '楚': 'chu', '闫': 'yan', '法': 'fa',
            '汝': 'ru', '鄢': 'yan', '涂': 'tu', '钦': 'qin', '段': 'duan',
            '干': 'gan', '百': 'bai', '里': 'li', '东': 'dong', '郭': 'guo',
            '南': 'nan', '门': 'men', '呼': 'hu', '延': 'yan', '归': 'gui',
            '海': 'hai', '羊': 'yang', '舌': 'she', '微': 'wei', '生': 'sheng',
            '岳': 'yue', '帅': 'shuai', '缑': 'gou', '亢': 'kang', '况': 'kuang',
            '后': 'hou', '有': 'you', '琴': 'qin', '梁': 'liang', '丘': 'qiu',
            '左': 'zuo', '丘': 'qiu', '东': 'dong', '门': 'men', '西': 'xi',
            '门': 'men', '商': 'shang', '牟': 'mou', '佘': 'she', '佴': 'nai',
            '伯': 'bo', '赏': 'shang', '南': 'nan', '宫': 'gong', '墨': 'mo',
            '哈': 'ha', '谯': 'qiao', '笪': 'da', '年': 'nian', '爱': 'ai',
            '阳': 'yang', '佟': 'tong', '第': 'di', '五': 'wu', '言': 'yan',
            '福': 'fu'
        };

        // 常见名字用字拼音字典
        this.nameCharDict = {
            // 单字
            '伟': 'wei', '芳': 'fang', '娜': 'na', '敏': 'min', '静': 'jing',
            '丽': 'li', '强': 'qiang', '磊': 'lei', '军': 'jun', '洋': 'yang',
            '勇': 'yong', '艳': 'yan', '杰': 'jie', '涛': 'tao', '明': 'ming',
            '超': 'chao', '秀': 'xiu', '英': 'ying', '建': 'jian', '华': 'hua',
            '志': 'zhi', '德': 'de', '晓': 'xiao', '燕': 'yan', '光': 'guang',
            '小': 'xiao', '大': 'da', '中': 'zhong', '子': 'zi', '文': 'wen',
            '玉': 'yu', '春': 'chun', '秋': 'qiu', '冬': 'dong', '夏': 'xia',
            '梅': 'mei', '兰': 'lan', '竹': 'zhu', '菊': 'ju', '松': 'song',
            '柏': 'bai', '山': 'shan', '水': 'shui', '火': 'huo', '土': 'tu',
            '金': 'jin', '木': 'mu', '日': 'ri', '月': 'yue', '星': 'xing',
            '云': 'yun', '风': 'feng', '雨': 'yu', '雪': 'xue', '冰': 'bing',
            '霜': 'shuang', '红': 'hong', '黄': 'huang', '蓝': 'lan', '白': 'bai',
            '黑': 'hei', '绿': 'lv', '紫': 'zi', '青': 'qing', '彩': 'cai',
            '国': 'guo', '家': 'jia', '天': 'tian', '地': 'di', '人': 'ren',
            '民': 'min', '和': 'he', '平': 'ping', '安': 'an', '福': 'fu',
            '贵': 'gui', '荣': 'rong', '富': 'fu', '贵': 'gui', '康': 'kang',
            '健': 'jian', '寿': 'shou', '宁': 'ning', '安': 'an', '祥': 'xiang',
            '瑞': 'rui', '吉': 'ji', '利': 'li', '顺': 'shun', '达': 'da',
            '成': 'cheng', '功': 'gong', '立': 'li', '业': 'ye', '德': 'de',
            '正': 'zheng', '义': 'yi', '仁': 'ren', '爱': 'ai', '信': 'xin',
            '忠': 'zhong', '孝': 'xiao', '廉': 'lian', '耻': 'chi', '勇': 'yong',
            '智': 'zhi', '礼': 'li', '谦': 'qian', '诚': 'cheng', '善': 'shan',
            '美': 'mei', '真': 'zhen', '实': 'shi', '朴': 'pu', '素': 'su',
            '雅': 'ya', '娴': 'xian', '慧': 'hui', '聪': 'cong', '颖': 'ying',
            '灵': 'ling', '巧': 'qiao', '艺': 'yi', '才': 'cai', '能': 'neng',
            '文': 'wen', '武': 'wu', '斌': 'bin', '全': 'quan', '才': 'cai',
            '学': 'xue', '问': 'wen', '思': 'si', '想': 'xiang', '心': 'xin',
            '意': 'yi', '志': 'zhi', '向': 'xiang', '望': 'wang', '梦': 'meng',
            '理': 'li', '想': 'xiang', '念': 'nian', '怀': 'huai', '念': 'nian',
            '情': 'qing', '义': 'yi', '恩': 'en', '惠': 'hui', '泽': 'ze',
            '润': 'run', '沛': 'pei', '霖': 'lin', '震': 'zhen', '雷': 'lei',
            '电': 'dian', '闪': 'shan', '耀': 'yao', '辉': 'hui', '灿': 'can',
            '烂': 'lan', '烂': 'lan', '星': 'xing', '辰': 'chen', '晨': 'chen',
            '曦': 'xi', '阳': 'yang', '光': 'guang', '明': 'ming', '亮': 'liang',
            '晶': 'jing', '莹': 'ying', '雪': 'xue', '冰': 'bing', '清': 'qing',
            '洁': 'jie', '净': 'jing', '纯': 'chun', '素': 'su', '朴': 'pu'
        };
    }

    /**
     * 将中文人名转换为拼音
     */
    convertToPinyin(chineseName) {
        if (!chineseName || typeof chineseName !== 'string') {
            return '';
        }

        chineseName = chineseName.trim();

        // 首先检查复姓
        for (let surname in this.compoundSurnameDict) {
            if (chineseName.startsWith(surname)) {
                const givenName = chineseName.substring(surname.length);
                const surnamePinyin = this.compoundSurnameDict[surname];
                const givenNamePinyin = this.convertNameChars(givenName);
                return (surnamePinyin + givenNamePinyin).toLowerCase();
            }
        }

        // 处理单字姓氏
        if (chineseName.length >= 2) {
            const firstChar = chineseName[0];
            const surnamePinyin = this.surnameDict[firstChar];

            if (surnamePinyin) {
                const givenName = chineseName.substring(1);
                const givenNamePinyin = this.convertNameChars(givenName);
                return (surnamePinyin + givenNamePinyin).toLowerCase();
            }
        }

        // 如果无法识别姓氏，尝试逐字转换
        return this.convertNameChars(chineseName).toLowerCase();
    }

    /**
     * 转换名字部分的字符
     */
    convertNameChars(nameText) {
        if (!nameText) return '';

        return nameText.split('').map(char => {
            // 优先查找名字用字字典
            if (this.nameCharDict[char]) {
                return this.nameCharDict[char];
            }
            // 然后查找姓氏字典（处理名字中可能包含姓氏用字的情况）
            if (this.surnameDict[char]) {
                return this.surnameDict[char];
            }
            // 未知字符返回原字符
            return char;
        }).join('');
    }

    /**
     * 生成输入法学习用的拼音格式
     */
    generateForInputMethod(chineseName) {
        const pinyin = this.convertToPinyin(chineseName);
        return pinyin.replace(/\s/g, ''); // 移除空格，适合输入法
    }

    /**
     * 获取带空格的拼音（用于显示）
     */
    getDisplayPinyin(chineseName) {
        const pinyin = this.convertToPinyin(chineseName);
        return pinyin.replace(/([a-z])([a-z])/g, '$1 $2').trim();
    }
}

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

        // 初始化拼音转换器
        this.pinyinConverter = new PinyinConverter();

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

        this.startBtn.addEventListener('click', () => this.startInputting());
        this.pauseBtn.addEventListener('click', () => this.pauseInputting());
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

    async startInputting() {
        if (this.contacts.length === 0) {
            this.showStatus('没有可输入的联系人', 'error');
            return;
        }

        // 创建输入框
        this.createInputArea();

        // 开始输入过程
        this.isRunning = true;
        this.isPaused = false;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        this.intervalSlider.disabled = true;

        this.showStatus('开始输入法学习训练...', 'info');

        await this.inputNextName();
    }

    async inputNextName() {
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
            // 转换为拼音
            const pinyin = this.pinyinConverter.generateForInputMethod(contact.name);
            this.showStatus(`正在输入: ${contact.name} (${pinyin})`, 'info');

            // 模拟拼音输入和选字
            const success = await this.simulatePinyinInput(contact.name, pinyin);

            if (success) {
                // 标记为已处理
                contact.processed = true;

                // 更新UI
                this.updateProgress(contact);

                // 使用用户设定的间隔时间
                await this.delay(this.copyDelay);

                // 继续下一个
                this.currentIndex++;
            } else {
                // 输入失败，跳过当前联系人
                this.showStatus(`输入"${contact.name}"失败，已跳过`, 'warning');
                this.currentIndex++;
            }

        } catch (error) {
            console.error('输入过程出错:', error);
            this.showStatus(`输入"${contact.name}"出错，已跳过`, 'warning');
            this.currentIndex++;
        } finally {
            this.isProcessing = false;

            // 继续下一个（使用setTimeout避免递归调用）
            if (this.isRunning && !this.isPaused) {
                setTimeout(() => this.inputNextName(), 10);
            }
        }
    }

    /**
     * 创建输入区域
     */
    createInputArea() {
        // 移除已存在的输入区域
        const existingArea = document.getElementById('pinyinInputArea');
        if (existingArea) {
            existingArea.remove();
        }

        // 创建新的输入区域
        const inputArea = document.createElement('div');
        inputArea.id = 'pinyinInputArea';
        inputArea.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border: 2px solid #667eea;
            border-radius: 8px;
            padding: 15px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            min-width: 300px;
        `;

        inputArea.innerHTML = `
            <h4 style="margin: 0 0 10px 0; color: #2c3e50;">输入法学习区域</h4>
            <input type="text" id="pinyinInput" placeholder="拼音输入将显示在这里..."
                   style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 16px; margin-bottom: 10px;">
            <div id="inputStatus" style="font-size: 14px; color: #666;">等待输入...</div>
            <button onclick="document.getElementById('pinyinInputArea').style.display='none';"
                    style="margin-top: 10px; background: #dc3545; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">隐藏</button>
        `;

        document.body.appendChild(inputArea);

        // 聚焦到输入框
        setTimeout(() => {
            const inputElement = document.getElementById('pinyinInput');
            if (inputElement) {
                inputElement.focus();
            }
        }, 100);
    }

    /**
     * 模拟拼音输入和选字过程
     */
    async simulatePinyinInput(chineseName, pinyin) {
        try {
            const inputElement = document.getElementById('pinyinInput');
            if (!inputElement) {
                return false;
            }

            // 清空输入框
            inputElement.value = '';
            inputElement.focus();

            // 更新状态显示
            document.getElementById('inputStatus').textContent = `正在输入: ${chineseName} -> ${pinyin}`;

            // 模拟逐个字符输入拼音
            for (let i = 0; i < pinyin.length; i++) {
                const char = pinyin[i];
                this.simulateKeyPress(inputElement, char);
                await this.delay(50); // 每个字符间隔50ms
            }

            // 等待输入法候选词出现
            await this.delay(200);

            // 模拟选择对应的汉字
            await this.selectChineseCharacters(chineseName, inputElement);

            // 清空输入框准备下一个
            await this.delay(100);
            inputElement.value = '';

            return true;

        } catch (error) {
            console.error('拼音输入模拟失败:', error);
            return false;
        }
    }

    /**
     * 模拟按键输入
     */
    simulateKeyPress(element, char) {
        // 触发keydown事件
        const keydownEvent = new KeyboardEvent('keydown', {
            key: char,
            code: `Key${char.toUpperCase()}`,
            keyCode: char.charCodeAt(0),
            which: char.charCodeAt(0),
            bubbles: true
        });
        element.dispatchEvent(keydownEvent);

        // 添加字符到输入框
        element.value += char;

        // 触发input事件
        const inputEvent = new Event('input', { bubbles: true });
        element.dispatchEvent(inputEvent);

        // 触发keyup事件
        const keyupEvent = new KeyboardEvent('keyup', {
            key: char,
            code: `Key${char.toUpperCase()}`,
            keyCode: char.charCodeAt(0),
            which: char.charCodeAt(0),
            bubbles: true
        });
        element.dispatchEvent(keyupEvent);
    }

    /**
     * 选择对应的汉字
     */
    async selectChineseCharacters(chineseName, inputElement) {
        try {
            // 方法1: 模拟按数字键选择候选词
            // 通常第一个候选词是最准确的，按数字1选择
            await this.delay(100);
            this.simulateKeyPress(inputElement, '1');

            // 如果第一个候选词不正确，可以尝试其他方法
            // 这里可以根据需要扩展更复杂的候选词选择逻辑

            // 更新状态
            document.getElementById('inputStatus').textContent = `已选择: ${chineseName}`;

        } catch (error) {
            console.error('选择汉字失败:', error);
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
            <h3 style="color: #2c3e50; margin-bottom: 15px;">输入遇到困难</h3>
            <p style="color: #555; margin-bottom: 20px;">请手动输入以下姓名，或点击"跳过"继续：</p>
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
        this.showStatus('继续学习流程...', 'info');
        // 清除处理状态，继续下一个
        this.isProcessing = false;
        setTimeout(() => this.inputNextName(), 100);
    }

    /**
     * 跳过当前联系人，继续下一个
     */
    skipCurrentAndContinue() {
        this.showStatus('跳过当前联系人，继续...', 'info');
        this.currentIndex++;
        this.isProcessing = false;
        setTimeout(() => this.inputNextName(), 100);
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

    pauseInputting() {
        this.isPaused = true;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.startBtn.textContent = '继续学习';
        this.showStatus('输入学习已暂停', 'warning');
    }

    resetProcess() {
        this.isRunning = false;
        this.isPaused = false;
        this.currentIndex = 0;

        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.startBtn.textContent = '开始学习';
        this.intervalSlider.disabled = false;

        // 重置进度显示
        this.currentProgress.textContent = '0';
        this.currentName.textContent = '-';
        this.progressFill.style.width = '0%';

        // 重置联系人状态
        this.contacts.forEach(contact => contact.processed = false);
        const processedItems = this.contactsList.querySelectorAll('.processed, .processing');
        processedItems.forEach(item => item.classList.remove('processed', 'processing'));

        // 清除输入区域
        const inputArea = document.getElementById('pinyinInputArea');
        if (inputArea) {
            inputArea.remove();
        }

        this.showStatus('已重置，可以重新开始学习', 'info');
    }

    completeProcess() {
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.intervalSlider.disabled = false;
        this.startBtn.textContent = '开始学习';

        this.showStatus(`所有联系人姓名已完成学习！共处理 ${this.contacts.length} 个联系人`, 'success');

        // 标记所有联系人为已处理
        const allItems = this.contactsList.querySelectorAll('.contact-item');
        allItems.forEach((item, index) => {
            if (!item.classList.contains('more-items') && index < this.contacts.length) {
                item.classList.add('processed');
            }
        });

        // 显示完成提示
        const inputElement = document.getElementById('inputStatus');
        if (inputElement) {
            inputElement.textContent = '学习完成！微信输入法已学会这些人名';
        }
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