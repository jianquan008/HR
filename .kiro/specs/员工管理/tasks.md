# 开发任务

## 概览
- **Feature**: 员工管理（档案 CRUD + 列表搜索）
- **任务数**: 5
- **项目大类**: Web 前端（React + TypeScript + Ant Design + Vite）
- **API 策略**: MSW Mock，内存数据存储，RESTful 风格

## 需求覆盖矩阵

| 验收标准 | 对应任务 | 覆盖状态 |
|----------|----------|----------|
| AC1.1: 表格展示员工数据（工号/姓名/部门/职位/手机号/入职日期/状态） | Task 2 | ✅ |
| AC1.2: 分页显示，默认每页 10 条 | Task 2 | ✅ |
| AC1.3: 表格加载中显示 loading 状态 | Task 2 | ✅ |
| AC2.1: 姓名/工号关键词模糊搜索刷新列表 | Task 2 | ✅ |
| AC2.2: 部门筛选过滤员工列表 | Task 2 | ✅ |
| AC2.3: 重置按钮清空条件显示完整列表 | Task 2 | ✅ |
| AC3.1: 点击新增弹出表单弹窗（姓名/部门/职位/手机号/邮箱/入职日期） | Task 3 | ✅ |
| AC3.2: 填写完整提交后创建记录、自动生成工号、关闭弹窗刷新列表 | Task 3 | ✅ |
| AC3.3: 必填字段校验错误提示 | Task 3 | ✅ |
| AC3.4: 手机号格式校验错误提示 | Task 3 | ✅ |
| AC4.1: 点击编辑弹出预填数据表单弹窗 | Task 4 | ✅ |
| AC4.2: 修改信息提交后更新记录、关闭弹窗刷新列表 | Task 4 | ✅ |
| AC4.3: 点击取消关闭弹窗不保存 | Task 4 | ✅ |
| AC4.4: 编辑时必填字段校验 | Task 4 | ✅ |
| AC5.1: 点击删除弹出确认对话框 | Task 5 | ✅ |
| AC5.2: 确认删除后删除记录刷新列表显示成功提示 | Task 5 | ✅ |
| AC5.3: 取消删除关闭确认框不执行操作 | Task 5 | ✅ |
| NFR-AC1.1: 所有操作完成后显示结果反馈 | Task 3, Task 4, Task 5 | ✅ |
| NFR-AC1.2: 提交按钮/表格 loading 防重复操作 | Task 2, Task 3, Task 4 | ✅ |
| NFR-AC1.3: 弹窗关闭时自动重置表单 | Task 3, Task 4 | ✅ |

## 任务列表

### Task 0: 项目基础搭建 ✅
**关联需求**: 全部（基础设施）
**目标**: 初始化 Vite + React + TypeScript 项目，安装 Ant Design、React Router、MSW 等依赖，配置 MSW 启动流程，建立项目目录结构和全局布局。
**依赖**: 无
**实施**:
1. 使用 Vite 创建 React + TypeScript 项目（或手动创建 package.json + vite.config.ts）
2. 安装依赖：`react`, `react-dom`, `react-router-dom`, `antd`, `dayjs`, `msw`
3. 配置 TypeScript strict 模式
4. 创建目录结构：`src/api/`、`src/mocks/`、`src/pages/`、`src/components/`、`src/types/`
5. 创建 `src/types/index.ts`，定义 `Employee` 接口
6. 创建 `src/components/AppLayout.tsx` 全局布局组件（左侧导航含"员工管理"菜单项）
7. 创建 `src/App.tsx` 路由配置（`/employees` 路由）
8. 创建 `src/main.tsx` 入口，启动 MSW 后渲染 App
9. 初始化 MSW：`npx msw init public/`，创建 `src/mocks/browser.ts`
10. 创建 `src/mocks/handlers.ts` 空 handlers 汇总文件

**文件**:
- package.json
- vite.config.ts
- tsconfig.json
- index.html
- src/main.tsx
- src/App.tsx
- src/types/index.ts
- src/components/AppLayout.tsx
- src/mocks/browser.ts
- src/mocks/handlers.ts

**验证**: `npm run dev` 启动无报错，访问 `http://localhost:5173` 可看到带左侧导航的空白布局页面，控制台显示 MSW 启动成功

---

### Task 1: Mock 数据层实现 ✅
**关联需求**: FR-001 (AC1.1, AC1.2), FR-002 (AC2.1, AC2.2), FR-003 (AC3.2), FR-004 (AC4.2), FR-005 (AC5.2)
**目标**: 实现员工 Mock 数据和 MSW handlers，提供完整的 CRUD API 模拟，包括分页和搜索支持。同时封装前端 API 调用函数。
**依赖**: Task 0
**实施**:
1. 创建 `src/mocks/employeeData.ts`：定义 15-20 条初始 Mock 员工数据，覆盖多个部门
2. 创建 `src/mocks/employeeHandlers.ts`：
   - GET `/api/employees`：支持 keyword（模糊匹配姓名/工号）、department 筛选、page/pageSize 分页，返回 `{ code, data: { list, total, page, pageSize }, message }`
   - POST `/api/employees`：接收 body 创建员工，自动生成 id 和工号（EMP+3位数字递增）
   - PUT `/api/employees/:id`：更新指定员工信息
   - DELETE `/api/employees/:id`：删除指定员工
3. 在 `src/mocks/handlers.ts` 中引入 employeeHandlers
4. 创建 `src/api/employees.ts`：封装 `getEmployees`、`createEmployee`、`updateEmployee`、`deleteEmployee` 四个 API 函数

**文件**:
- src/mocks/employeeData.ts
- src/mocks/employeeHandlers.ts
- src/mocks/handlers.ts（更新）
- src/api/employees.ts

**验证**: 在浏览器开发者工具 Network 面板发起请求 `/api/employees`，能收到 Mock 响应数据（含分页信息）

---

### Task 2: 员工列表页（表格 + 搜索筛选 + 分页） ✅
**关联需求**: FR-001 (AC1.1, AC1.2, AC1.3), FR-002 (AC2.1, AC2.2, AC2.3), NFR-001 (AC1.2)
**目标**: 实现 EmployeeListPage 页面，包含搜索表单（关键词输入 + 部门下拉 + 搜索/重置按钮）和 Ant Design Table（含分页、loading 状态）。
**依赖**: Task 1
**实施**:
1. 创建 `src/pages/EmployeeListPage.tsx`：
   - 页面顶部：搜索区域使用 `Form` 横向布局，包含 `Input`（姓名/工号）、`Select`（部门下拉：技术部/产品部/市场部/人力资源部/财务部）、搜索按钮、重置按钮
   - 搜索按钮触发 API 请求带 keyword + department 参数
   - 重置按钮调用 `form.resetFields()` 后重新请求无条件列表
   - 中间：「新增员工」按钮（预留 onClick，Task 3 实现）
   - 主体：Ant Design `Table`，columns 定义工号/姓名/部门/职位/手机号/入职日期/状态（Tag 标签显示）/操作列（编辑/删除按钮预留）
   - Table `pagination` 配置：`total` 从 API 返回，`pageSize=10`，`onChange` 切换分页请求
   - Table `loading` 绑定请求状态
2. 在 `src/App.tsx` 中注册路由，设置 `/employees` 为默认跳转

**文件**:
- src/pages/EmployeeListPage.tsx
- src/App.tsx（更新路由）

**验证**:
- 访问页面显示员工数据表格，含 7 列 + 操作列
- 分页切换正常（显示总条数，翻页请求新数据）
- 输入关键词搜索后列表过滤正确
- 选择部门后列表过滤正确
- 点击重置后恢复完整列表
- 加载时显示 loading 动画

---

### Task 3: 新增员工功能 ✅
**关联需求**: FR-003 (AC3.1, AC3.2, AC3.3, AC3.4), NFR-001 (AC1.1, AC1.2, AC1.3)
**目标**: 实现 EmployeeFormModal 组件（create 模式），支持表单校验、提交新增、成功反馈和弹窗自动重置。
**依赖**: Task 2
**实施**:
1. 创建 `src/components/EmployeeFormModal.tsx`：
   - Props：`open`, `mode`('create'|'edit'), `initialValues?`, `onSuccess`, `onCancel`
   - 表单字段：姓名（必填）、部门（必填，Select）、职位（必填）、手机号（必填，pattern 校验 `/^1[3-9]\d{9}$/`）、邮箱（选填，email 规则）、入职日期（必填，DatePicker）
   - 提交时按钮显示 loading 防重复
   - 成功后 `message.success('新增员工成功')`，调用 `onSuccess` 回调
   - Modal `afterClose` 中 `form.resetFields()` 重置表单
2. 在 `EmployeeListPage` 中集成：
   - 点击"新增员工"按钮 → 打开 `EmployeeFormModal(mode="create")`
   - `onSuccess` 回调中关闭弹窗 + 重新请求列表

**文件**:
- src/components/EmployeeFormModal.tsx
- src/pages/EmployeeListPage.tsx（更新）

**验证**:
- 点击新增按钮弹出表单弹窗
- 不填必填字段提交显示校验错误
- 手机号输入不合法格式显示校验提示
- 填写完整提交后弹窗关闭，列表刷新显示新员工（工号自动生成）
- 成功提示消息显示
- 再次打开弹窗表单已重置

---

### Task 4: 编辑员工功能 ✅
**关联需求**: FR-004 (AC4.1, AC4.2, AC4.3, AC4.4), NFR-001 (AC1.1, AC1.2, AC1.3)
**目标**: 复用 EmployeeFormModal（edit 模式），支持预填数据、修改提交和取消操作。
**依赖**: Task 3
**实施**:
1. 在 `EmployeeListPage` 中：
   - 操作列"编辑"按钮 onClick 设置当前编辑员工数据，打开 `EmployeeFormModal(mode="edit", initialValues=当前员工)`
   - `onSuccess` 回调中关闭弹窗 + 刷新列表
   - `onCancel` 关闭弹窗不触发请求
2. 在 `EmployeeFormModal` 中：
   - mode="edit" 时 Modal 标题显示"编辑员工"
   - 通过 `form.setFieldsValue(initialValues)` 预填数据（useEffect 监听 initialValues 变化）
   - 提交时调用 `updateEmployee(id, data)` PUT 请求
   - 成功后 `message.success('编辑员工成功')`

**文件**:
- src/components/EmployeeFormModal.tsx（更新）
- src/pages/EmployeeListPage.tsx（更新）

**验证**:
- 点击编辑按钮弹出弹窗，表单预填当前员工数据
- 修改字段提交后弹窗关闭，列表中该员工信息已更新
- 点击取消弹窗关闭，数据无变化
- 清空必填字段提交显示校验错误
- 成功提示消息显示

---

### Task 5: 删除员工功能 ✅
**关联需求**: FR-005 (AC5.1, AC5.2, AC5.3), NFR-001 (AC1.1)
**目标**: 实现删除确认对话框和删除操作，支持成功/取消反馈。
**依赖**: Task 2
**实施**:
1. 在 `EmployeeListPage` 操作列"删除"按钮 onClick：
   - 调用 `Modal.confirm({ title: '确认删除', content: '确定要删除该员工吗？', onOk: 执行删除 })`
   - onOk 中调用 `deleteEmployee(id)`，成功后 `message.success('删除成功')` + 刷新列表
   - 取消则关闭确认框，不执行任何操作

**文件**:
- src/pages/EmployeeListPage.tsx（更新）

**验证**:
- 点击删除按钮弹出确认对话框，内容为"确定要删除该员工吗？"
- 确认删除后该员工从列表消失，显示成功提示
- 取消删除后列表无变化

---

## 进度

| 任务 | 关联需求 | 状态 |
|------|----------|------|
| Task 0: 项目基础搭建 | 全部 | ✅ |
| Task 1: Mock 数据层实现 | FR-001, FR-002, FR-003, FR-004, FR-005 | ✅ |
| Task 2: 员工列表页（表格+搜索筛选+分页） | FR-001, FR-002, NFR-001 | ✅ |
| Task 3: 新增员工功能 | FR-003, NFR-001 | ✅ |
| Task 4: 编辑员工功能 | FR-004, NFR-001 | ✅ |
| Task 5: 删除员工功能 | FR-005, NFR-001 | ✅ |
