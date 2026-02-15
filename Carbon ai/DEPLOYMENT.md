# 珠小碳 - 云端部署指南

## 🚀 Vercel 免费部署步骤

### 第一步：准备代码
1. 确保项目文件夹包含以下文件：
   - `珠小碳.html` - 前端页面
   - `api/chat.js` - 后端API
   - `vercel.json` - Vercel配置
   - `package.json` - 项目配置

### 第二步：创建GitHub仓库
1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角的 "+" 按钮
3. 选择 "New repository"
4. 填写仓库信息：
   - Repository name: `zhuxiaotan`（或其他名称）
   - Description: 珠海碳普惠助手
   - 选择 "Public" 或 "Private"
5. 点击 "Create repository"

### 第三步：上传代码到GitHub
**方法A：使用Git命令行**
```bash
# 在项目文件夹中打开命令行
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/zhuxiaotan.git
git push -u origin main
```

**方法B：使用GitHub网页上传**
1. 在GitHub仓库页面点击 "uploading an existing file"
2. 拖拽项目文件夹中的所有文件到上传区域
3. 点击 "Commit changes"

### 第四步：部署到Vercel
1. 访问 [Vercel](https://vercel.com) 并注册/登录
2. 点击 "Add New..." → "Project"
3. 选择你的GitHub仓库 `zhuxiaotan`
4. 配置项目：
   - Framework Preset: "Other"
   - Root Directory: "./"
   - Build Command: (留空)
   - Output Directory: (留空)
5. 点击 "Deploy"

### 第五步：设置环境变量（可选但推荐）
1. 部署完成后，进入项目设置
2. 点击 "Settings" → "Environment Variables"
3. 添加环境变量：
   - Name: `QWEN_API_KEY`
   - Value: `sk-4eae3909ff47403094c55e62ce6cc339`
4. 点击 "Save"

### 第六步：获取访问地址
1. 部署完成后，Vercel会提供一个访问地址
2. 格式：`https://你的项目名.vercel.app/珠小碳.html`
3. 例如：`https://zhuxiaotan.vercel.app/珠小碳.html`

## 📱 访问你的应用
- 在任何设备上访问Vercel提供的地址
- 无需任何额外配置
- 支持HTTPS，安全可靠

## 🔧 本地测试
在部署前，你可以先在本地测试：
```bash
# 安装Vercel CLI
npm i -g vercel

# 本地运行
vercel dev

# 访问 http://localhost:3000/珠小碳.html
```

## 💡 常见问题

**Q: 部署后无法访问？**
A: 检查Vercel部署日志，确认没有错误

**Q: API调用失败？**
A: 确保环境变量 `QWEN_API_KEY` 已正确设置

**Q: 如何更新代码？**
A: 推送代码到GitHub，Vercel会自动重新部署

**Q: 免费额度是多少？**
A: Vercel免费套餐包括：
- 100GB带宽/月
- 无限项目
- 自动HTTPS
- 全球CDN

## 🎉 完成！
现在你的珠小碳已经部署到云端，任何人都可以通过互联网访问了！