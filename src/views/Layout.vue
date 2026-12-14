<template>
  <el-container class="layout-container">
    <!-- 左侧导航 -->
    <el-aside width="240px" class="aside">
      <div class="logo">
        <el-icon class="logo-icon"><Reading /></el-icon>
        非遗数字中枢
      </div>
      <el-menu
        :default-active="route.path"
        router
        background-color="transparent"
        text-color="#d4c4ae"
        active-text-color="#ffd04b"
        class="custom-menu"
      >
        <el-menu-item index="/heritage">
          <el-icon><Collection /></el-icon>
          <span>非遗项目管理</span>
        </el-menu-item>
        <el-menu-item index="/comment">
          <el-icon><ChatLineSquare /></el-icon>
          <span>留言审核管理</span>
        </el-menu-item>
        <el-menu-item index="/users">
          <el-icon><User /></el-icon>
          <span>工作人员管理</span>
        </el-menu-item>
        <el-menu-item index="/stats">
          <el-icon><DataLine /></el-icon>
          <span>非遗数据看板</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <!-- 右侧主体 -->
    <el-container>
      <el-header class="header">
        <div class="header-title">传承文化 · 感受匠心</div>
        <div class="header-right">
          <el-tag type="warning" effect="plain" class="role-tag">超级管理员</el-tag>
          <span class="welcome">欢迎，{{ nickname }}</span>
          <el-button type="danger" size="small" plain @click="handleLogout">退出登录</el-button>
        </div>
      </el-header>
      
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { Reading, Collection, ChatLineSquare, User, DataLine } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const nickname = ref(localStorage.getItem('nickname') || '管理员')

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出系统吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    localStorage.clear()
    router.push('/login')
  }).catch(() => {})
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.aside {
  background-color: #2b332b; /* 墨绿底色 */
  box-shadow: 2px 0 10px rgba(0,0,0,0.1);
  transition: width 0.3s;
}
.logo {
  height: 70px;
  line-height: 70px;
  text-align: center;
  color: #ffd04b;
  font-size: 22px;
  font-weight: bold;
  background-color: #222a22;
  letter-spacing: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
.logo-icon {
  font-size: 24px;
}
.custom-menu {
  border-right: none;
}
.custom-menu .el-menu-item {
  font-size: 16px;
  margin: 10px 15px;
  border-radius: 8px;
  transition: all 0.3s;
}
.custom-menu .el-menu-item:hover {
  background-color: rgba(255, 208, 75, 0.1);
}
.custom-menu .el-menu-item.is-active {
  background-color: #8b6f47;
  color: #fff !important;
  box-shadow: 0 4px 12px rgba(139, 111, 71, 0.3);
}
.header {
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  z-index: 10;
}
.header-title {
  font-size: 20px;
  color: #8b6f47;
  font-weight: bold;
  letter-spacing: 2px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}
.role-tag {
  font-weight: bold;
}
.welcome {
  color: #666;
  font-size: 14px;
}
.main-content {
  background-color: #f5f2eb;
  padding: 20px;
}
</style>