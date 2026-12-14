<template>
  <div class="page-container">
    <div class="toolbar">
      <el-button type="primary" @click="openDialog()">
        <el-icon style="margin-right: 5px"><Plus /></el-icon>新增非遗项目
      </el-button>
    </div>

    <el-table :data="list" border v-loading="loading" style="width: 100%" stripe>
      <el-table-column prop="id" label="ID" width="60" align="center" />
      <el-table-column prop="title" label="项目名称" width="120">
        <template #default="{ row }">
          <span style="font-weight: bold; color: #8b6f47;">{{ row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="category" label="类别" width="100" />
      <el-table-column prop="region" label="发源地" width="100" />
      <el-table-column prop="masters" label="当今大师" width="200" />
      <el-table-column prop="summary" label="项目简介" show-overflow-tooltip />
      <el-table-column label="操作" width="160" align="center">
        <template #default="{ row }">
          <el-button size="small" type="primary" plain @click="openDialog(row)">编辑</el-button>
          <el-button size="small" type="danger" plain @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination">
      <el-pagination
        :current-page="page"
        :page-size="size"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="handlePageChange"
      />
    </div>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑非遗项目' : '新增非遗项目'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="项目名称">
          <el-input v-model="form.title" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="类别">
          <el-input v-model="form.category" placeholder="如：传统美术" />
        </el-form-item>
        <el-form-item label="发源地">
          <el-input v-model="form.region" placeholder="如：江苏苏州" />
        </el-form-item>
        <el-form-item label="当今大师">
          <el-input v-model="form.masters" placeholder="如：国家级非遗传承人：xxx" />
        </el-form-item>
        <el-form-item label="项目简介">
          <el-input v-model="form.summary" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="封面图">
          <el-upload
            class="upload-demo"
            action="http://localhost:3000/api/upload"
            :headers="uploadHeaders"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
          >
            <el-button type="primary" plain>点击上传</el-button>
          </el-upload>
          <el-image 
            v-if="form.cover" 
            :src="'http://localhost:3000' + form.cover" 
            style="width: 120px; margin-top: 10px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);" 
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave" :loading="saving">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import request from '../utils/request'

const list = ref([])
const page = ref(1)
const size = ref(10)
const total = ref(0)
const loading = ref(false)
const dialogVisible = ref(false)
const saving = ref(false)

const form = reactive({
  id: null,
  title: '',
  category: '',
  region: '',
  masters: '',
  summary: '',
  cover: ''
})

const uploadHeaders = {
  Authorization: `Bearer ${localStorage.getItem('token')}`
}

const fetchList = async (p = 1) => {
  loading.value = true
  page.value = p
  try {
    const data = await request.get('/heritage', { params: { page: p, size: size.value } })
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

const handlePageChange = (p) => {
  fetchList(p)
}

const openDialog = (row = null) => {
  if (row) {
    Object.assign(form, row)
  } else {
    Object.assign(form, { id: null, title: '', category: '', region: '', masters: '', summary: '', cover: '' })
  }
  dialogVisible.value = true
}

const handleUploadSuccess = (res) => {
  if (res.code === 0) {
    form.cover = res.data.url
    ElMessage.success('封面上传成功')
  }
}

const handleSave = async () => {
  if (!form.title) return ElMessage.warning('请输入项目名称')
  saving.value = true
  try {
    if (form.id) {
      await request.put(`/heritage/${form.id}`, form)
    } else {
      await request.post('/heritage', form)
    }
    ElMessage.success('保存成功')
    dialogVisible.value = false
    fetchList(page.value)
  } finally {
    saving.value = false
  }
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除该项目吗？', '警告', {
    type: 'warning'
  }).then(async () => {
    await request.delete(`/heritage/${id}`)
    ElMessage.success('删除成功')
    fetchList(page.value)
  }).catch(() => {})
}

onMounted(() => {
  fetchList()
})
</script>

<style scoped>
.page-container {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  min-height: calc(100vh - 100px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}
.toolbar {
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-start;
}
.pagination {
  margin-top: 25px;
  display: flex;
  justify-content: flex-end;
}

/* 覆盖表格样式为古风 */
:deep(.el-table th.el-table__cell) {
  background-color: #faf8f5 !important;
  color: #8b6f47;
  font-weight: bold;
  font-size: 15px;
}
:deep(.el-table td.el-table__cell) {
  color: #444;
  padding: 12px 0;
}
</style>