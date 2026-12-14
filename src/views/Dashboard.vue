<template>
  <div class="dashboard-container">
    <!-- 顶部四个数据卡片 -->
    <el-row :gutter="20" class="top-cards">
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <div class="card-title">非遗项目总数</div>
          <div class="card-number">{{ heritageCount }} <span class="unit">项</span></div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <div class="card-title">累计游客访问</div>
          <div class="card-number">12,504 <span class="unit">次</span></div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <div class="card-title">待审核留言</div>
          <div class="card-number" style="color: #e6a23c;">{{ commentCount }} <span class="unit">条</span></div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <div class="card-title">系统工作人员</div>
          <div class="card-number">4 <span class="unit">人</span></div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 下方图表区 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="16">
        <el-card shadow="hover">
          <template #header>
            <div class="chart-header">非遗项目访客趋势（近7天）</div>
          </template>
          <!-- 纯 SVG 绘制的古风折线图 -->
          <div class="svg-chart-container">
            <svg viewBox="0 0 500 200" class="line-chart">
              <!-- 渐变背景 -->
              <defs>
                <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stop-color="#c9a96e" stop-opacity="0.4" />
                  <stop offset="100%" stop-color="#c9a96e" stop-opacity="0" />
                </linearGradient>
              </defs>
              
              <!-- 网格线 -->
              <line x1="0" y1="50" x2="500" y2="50" stroke="#f0f0f0" stroke-width="1" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#f0f0f0" stroke-width="1" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#f0f0f0" stroke-width="1" />
              
              <!-- 面积填充 -->
              <path d="M 10 150 L 85 80 L 160 120 L 235 50 L 310 90 L 385 40 L 470 70 L 470 200 L 10 200 Z" fill="url(#gradient)" />
              
              <!-- 折线 -->
              <path d="M 10 150 L 85 80 L 160 120 L 235 50 L 310 90 L 385 40 L 470 70" fill="none" stroke="#8b6f47" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
              
              <!-- 数据点 -->
              <circle cx="10" cy="150" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="85" cy="80" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="160" cy="120" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="235" cy="50" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="310" cy="90" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="385" cy="40" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
              <circle cx="470" cy="70" r="5" fill="#fff" stroke="#8b6f47" stroke-width="2" />
            </svg>
            <!-- X轴标签 -->
            <div class="x-axis">
              <span>5月17日</span>
              <span>5月18日</span>
              <span>5月19日</span>
              <span>5月20日</span>
              <span>5月21日</span>
              <span>5月22日</span>
              <span>5月23日</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div class="chart-header">各非遗项目关注度</div>
          </template>
          <div class="pie-mock">
            <div class="pie-item"><span class="dot bg-brown"></span>苏绣 (45%)</div>
            <div class="pie-item"><span class="dot bg-gold"></span>粤绣 (25%)</div>
            <div class="pie-item"><span class="dot bg-green"></span>湘绣 (20%)</div>
            <div class="pie-item"><span class="dot bg-gray"></span>蜀绣 (10%)</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

// 动态数据变量
const heritageCount = ref(0)
const commentCount = ref(0)

// 从后端拉取真实数据进行统计
onMounted(async () => {
  try {
    // 获取非遗数量
    const res1 = await request.get('/heritage?page=1&size=1')
    heritageCount.value = res1.total

    // 获取待审核留言数量
    const res2 = await request.get('/comment/pending')
    commentCount.value = res2.length
  } catch (e) {
    console.error('看板数据加载失败', e)
  }
})
</script>

<style scoped>
.dashboard-container {
  min-height: calc(100vh - 100px);
}
.data-card {
  border-radius: 12px;
  border: none;
  background: #fff;
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}
.card-title {
  color: #999;
  font-size: 14px;
  margin-bottom: 10px;
}
.card-number {
  font-size: 32px;
  font-weight: bold;
  color: #8b6f47;
}
.unit {
  font-size: 14px;
  color: #999;
  font-weight: normal;
}
.chart-header {
  font-weight: bold;
  color: #8b6f47;
}

/* 折线图容器 */
.svg-chart-container {
  width: 100%;
  padding: 20px 0;
}
.line-chart {
  width: 100%;
  height: 220px;
  overflow: visible;
}
.x-axis {
  display: flex;
  justify-content: space-between;
  padding: 10px 10px 0 0;
  font-size: 12px;
  color: #999;
}

/* 饼图模拟 */
.pie-mock { padding: 20px 0; }
.pie-item {
  font-size: 15px;
  color: #444;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 10px;
}
.bg-brown { background-color: #8b6f47; }
.bg-gold { background-color: #c9a96e; }
.bg-green { background-color: #5c7a5c; }
.bg-gray { background-color: #a0a0a0; }
</style>