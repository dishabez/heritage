<template>
  <div class="login-container">
    <!-- 登录卡片：背景使用图一的边框图 -->
    <div class="login-box">
      <!-- 标题文字调整为浅色，以便在深色背景上显示 -->
      <h2 class="login-title">非遗数字化管理后台</h2>
      
      <el-form :model="form" label-width="0" class="login-form">
        <el-form-item>
          <el-input 
            v-model="form.username" 
            placeholder="请输入用户名 (admin)" 
            size="large" 
            class="custom-input"
          />
        </el-form-item>
        <el-form-item>
          <el-input 
            v-model="form.password" 
            type="password" 
            placeholder="请输入密码 (123456)" 
            size="large" 
            show-password 
            class="custom-input"
          />
        </el-form-item>
        <el-form-item style="margin-top: 30px;">
          <el-button 
            type="primary" 
            size="large" 
            class="login-btn" 
            @click="handleLogin" 
            :loading="loading"
          >
            登 录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '../utils/request'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  username: '',
  password: ''
})

const handleLogin = async () => {
  if (!form.username || !form.password) {
    return ElMessage.warning('请输入账号和密码')
  }
  loading.value = true
  try {
    const data = await request.post('/auth/login', form)
    localStorage.setItem('token', data.token)
    localStorage.setItem('nickname', data.nickname)
    localStorage.setItem('role', data.role)
    ElMessage.success('登录成功')
    router.push('/heritage')
  } catch (error) {
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* 整体背景依然用古风大图 bg.jpg */
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url('../assets/bg.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* 登录框：使用图一的边框图作为背景 */
.login-box {
  width: 460px;
  padding: 60px 50px; /* 增加内边距，让内容不要贴到边框上 */
  background-image: url('../assets/login-box.png');
  background-size: 100% 100%; /* 让边框图完美拉伸适应盒子 */
  background-repeat: no-repeat;
  background-position: center;
  box-sizing: border-box;
  /* 如果图一有阴影，可以在这里额外加一点 */
  box-shadow: 0 10px 30px rgba(0,0,0,0.5); 
}

/* 标题文字 */
.login-title {
  text-align: center;
  margin-bottom: 35px;
  color: #ffffff; /* 白色字体适应深色边框 */
  font-size: 26px;
  letter-spacing: 3px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.6);
  font-weight: bold;
}

/* 自定义输入框样式 */
.custom-input :deep(.el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.85); /* 微微透明的白底，高级感 */
  border-radius: 4px;
  box-shadow: none;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.custom-input :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #c9a96e inset; /* 聚焦时显示金色边框 */
}

.custom-input :deep(.el-input__inner) {
  color: #333;
  height: 45px;
}

/* 登录按钮：古铜金配色 */
.login-btn {
  width: 100%;
  height: 48px;
  font-size: 18px;
  letter-spacing: 4px;
  background: linear-gradient(135deg, #c9a96e 0%, #8b6f47 100%);
  border: none;
  border-radius: 6px;
  box-shadow: 0 4px 15px rgba(139, 111, 71, 0.4);
}

.login-btn:hover {
  background: linear-gradient(135deg, #d4b57c 0%, #9c7f55 100%);
}
</style>