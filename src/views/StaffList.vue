<template>
  <div class="page-container">
    <div class="toolbar">
      <el-button type="primary">
        <el-icon style="margin-right: 5px"><Plus /></el-icon>新增工作人员
      </el-button>
    </div>

    <el-table :data="staffList" border style="width: 100%" stripe>
      <el-table-column prop="id" label="工号" width="80" align="center" />
      <el-table-column prop="name" label="姓名" width="120" />
      <el-table-column prop="role" label="负责岗位" width="150">
        <template #default="{ row }">
          <el-tag :type="row.role === '超级管理员' ? 'danger' : 'success'" effect="plain">
            {{ row.role }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="phone" label="联系电话" width="150" />
      <el-table-column prop="status" label="账号状态" width="120">
        <template #default="{ row }">
          <span :style="{ color: row.status === 1 ? '#67c23a' : '#f56c6c' }">
            ● {{ row.status === 1 ? '正常' : '已禁用' }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="lastLogin" label="最后登录时间" />
      <el-table-column label="操作" width="200" align="center">
        <template #default="{ row }">
          <el-button size="small" type="primary" plain @click="openEdit(row)">编辑</el-button>
          <el-button 
            size="small" 
            :type="row.status === 1 ? 'danger' : 'success'" 
            plain 
            @click="toggleStatus(row)"
          >
            {{ row.status === 1 ? '禁用' : '启用' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="编辑工作人员信息" width="400px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="姓名">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="岗位">
          <el-select v-model="editForm.role" style="width: 100%">
            <el-option label="超级管理员" value="超级管理员" />
            <el-option label="内容编辑" value="内容编辑" />
            <el-option label="留言审核员" value="留言审核员" />
            <el-option label="素材管理员" value="素材管理员" />
          </el-select>
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="editForm.phone" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveEdit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 扩展了 status 字段（1正常，0禁用）
const staffList = ref([
  { id: 1001, name: '张管理', role: '超级管理员', phone: '13800138000', status: 1, lastLogin: '2024-05-23 10:00' },
  { id: 1002, name: '李编辑', role: '内容编辑', phone: '13900139000', status: 1, lastLogin: '2024-05-22 15:30' },
  { id: 1003, name: '王审核', role: '留言审核员', phone: '13700137000', status: 1, lastLogin: '2024-05-23 09:15' },
  { id: 1004, name: '赵素材', role: '素材管理员', phone: '13600136000', status: 1, lastLogin: '2024-05-20 11:20' }
])

const dialogVisible = ref(false)
const editForm = reactive({
  id: null,
  name: '',
  role: '',
  phone: ''
})

const openEdit = (row) => {
  Object.assign(editForm, row)
  dialogVisible.value = true
}

const saveEdit = () => {
  const target = staffList.value.find(item => item.id === editForm.id)
  if (target) {
    Object.assign(target, editForm)
    ElMessage.success('信息修改成功')
    dialogVisible.value = false
  }
}

const toggleStatus = (row) => {
  if (row.status === 1) {
    ElMessageBox.confirm(`确定要禁用【${row.name}】的账号吗？`, '警告', { type: 'warning' }).then(() => {
      row.status = 0
      ElMessage.success('账号已禁用')
    }).catch(() => {})
  } else {
    row.status = 1
    ElMessage.success('账号已启用')
  }
}
</script>

<style scoped>
.page-container {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  min-height: calc(100vh - 100px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}
.toolbar { margin-bottom: 20px; }
:deep(.el-table th.el-table__cell) {
  background-color: #faf8f5 !important;
  color: #8b6f47;
  font-weight: bold;
}
</style>