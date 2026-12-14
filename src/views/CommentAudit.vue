<template>
  <div class="page-container">
    <el-table :data="list" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" align="center" />
      <el-table-column prop="heritage_title" label="所属非遗" width="150" />
      <el-table-column prop="nickname" label="留言人" width="120" />
      <el-table-column prop="content" label="留言内容" show-overflow-tooltip />
      <el-table-column prop="created_at" label="时间" width="180">
        <template #default="{ row }">
          {{ new Date(row.created_at).toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" align="center">
        <template #default="{ row }">
          <el-button size="small" type="success" plain @click="handleAudit(row.id, 1)">通过</el-button>
          <el-button size="small" type="danger" plain @click="handleAudit(row.id, 2)">驳回</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../utils/request'

const list = ref([])

const fetchList = async () => {
  const data = await request.get('/comment/pending')
  list.value = data
}

const handleAudit = async (id, status) => {
  await request.put(`/comment/${id}/audit`, { status })
  ElMessage.success('操作成功')
  fetchList()
}

onMounted(() => {
  fetchList()
})
</script>

<style scoped>
.page-container {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  min-height: calc(100px);
}
</style>