# 技术设计

## 需求追溯

| 需求 | AC | 设计方案 |
|------|-----|----------|
| FR-001 员工列表展示 | AC1.1 表格展示员工数据 | `EmployeeListPage` 使用 Ant Design `Table` 组件，columns 包含工号/姓名/部门/职位/手机号/入职日期/状态 |
| FR-001 员工列表展示 | AC1.2 分页显示 | Table `pagination` 配置 `pageSize=10`，受控分页参数通过 API 传递 |
| FR-001 员工列表展示 | AC1.3 loading 状态 | Table `loading` 属性绑定请求 loading 状态 |
| FR-002 搜索与筛选 | AC2.1 关键词搜索 | 搜索区使用 `Form` + `Input`（姓名/工号），提交时以 `keyword` 参数请求 API |
| FR-002 搜索与筛选 | AC2.2 部门筛选 | `Select` 组件提供部门下拉，选中后以 `department` 参数请求 API |
| FR-002 搜索与筛选 | AC2.3 重置 | `Form.resetFields()` 清空条件后重新请求完整列表 |
| FR-003 新增员工 | AC3.1 弹出新增表单 | `EmployeeFormModal` 组件，`mode="create"`，包含姓名/部门/职位/手机号/邮箱/入职日期字段 |
| FR-003 新增员工 | AC3.2 提交创建 | POST `/api/employees`，成功后 `message.success` + 关闭弹窗 + 刷新列表 |
| FR-003 新增员工 | AC3.3 必填校验 | Ant Design Form `rules: [{ required: true }]` |
| FR-003 新增员工 | AC3.4 手机号格式校验 | 自定义 `pattern` 规则：`/^1[3-9]\d{9}$/` |
| FR-004 编辑员工 | AC4.1 预填编辑表单 | 复用 `EmployeeFormModal`，`mode="edit"`，通过 `initialValues` 预填数据 |
| FR-004 编辑员工 | AC4.2 提交更新 | PUT `/api/employees/:id`，成功后关闭弹窗 + 刷新列表 |
| FR-004 编辑员工 | AC4.3 取消关闭 | Modal `onCancel` 关闭弹窗，不触发提交 |
| FR-004 编辑员工 | AC4.4 编辑时必填校验 | 与新增共用同一套校验规则 |
| FR-005 删除员工 | AC5.1 确认对话框 | `Modal.confirm` 提示"确定要删除该员工吗？" |
| FR-005 删除员工 | AC5.2 确认删除 | DELETE `/api/employees/:id`，成功后 `message.success` + 刷新列表 |
| FR-005 删除员工 | AC5.3 取消删除 | confirm 取消回调，不执行任何操作 |
| NFR-001 交互体验 | AC1.1 操作反馈 | 所有 CUD 操作使用 `message.success` / `message.error` 提示 |
| NFR-001 交互体验 | AC1.2 loading 防重复 | 提交按钮 `loading` 状态 + Table loading 状态 |
| NFR-001 交互体验 | AC1.3 弹窗重置 | Modal `afterClose` 回调中 `form.resetFields()` |

## 架构设计

```mermaid
graph TB
    subgraph 浏览器
        App[App.tsx 路由] --> Layout[AppLayout 全局布局]
        Layout --> ELP[EmployeeListPage]
        ELP --> SearchForm[搜索表单区域]
        ELP --> Table[Ant Table 列表]
        ELP --> Modal[EmployeeFormModal]
        ELP --> Confirm[删除确认框]
    end

    subgraph API层
        API[api/employees.ts]
    end

    subgraph Mock层
        MSW[MSW Service Worker]
        Handlers[employeeHandlers.ts]
        Data[employeeData.ts]
    end

    ELP --> API
    API -->|HTTP| MSW
    MSW --> Handlers
    Handlers --> Data
```

## 布局设计

- **布局模式**: dashboard 型，左侧导航 + 右侧内容区
- **复用已有 AppLayout 组件**（含 Sider 导航）
- **内容区布局**: 上方搜索表单 → 中间操作按钮 → 下方数据表格

## 组件设计

| 组件 | 职责 | 文件路径 |
|------|------|----------|
| EmployeeListPage | 员工管理页面主体，组合搜索/表格/弹窗 | src/pages/EmployeeListPage.tsx |
| EmployeeFormModal | 新增/编辑员工表单弹窗 | src/components/EmployeeFormModal.tsx |
| AppLayout | 全局布局（已有，增加员工管理导航项） | src/components/AppLayout.tsx |

## API 策略

使用 MSW Mock，所有数据存储在内存变量中。

| 端点 | 方法 | 参数 | 说明 |
|------|------|------|------|
| /api/employees | GET | keyword, department, page, pageSize | 列表查询，支持模糊搜索和部门筛选，返回分页数据 |
| /api/employees | POST | body: EmployeeCreateDTO | 新增员工，自动生成 id 和工号 |
| /api/employees/:id | PUT | body: EmployeeUpdateDTO | 更新员工信息 |
| /api/employees/:id | DELETE | - | 删除员工 |

**响应格式**:
```json
{
  "code": 200,
  "data": { ... },
  "message": "success"
}
```

**列表响应 data 结构**:
```json
{
  "list": [],
  "total": 0,
  "page": 1,
  "pageSize": 10
}
```

## 数据模型

```typescript
interface Employee {
  id: string;
  employeeNo: string;    // 工号，自动生成 EMP001 格式
  name: string;          // 姓名
  department: string;    // 部门
  position: string;      // 职位
  phone: string;         // 手机号
  email?: string;        // 邮箱（可选）
  hireDate: string;      // 入职日期 YYYY-MM-DD
  status: 'active' | 'inactive'; // 在职/离职
}
```

## 文件结构

```
src/
├── main.tsx                          # 应用入口（启动 MSW）
├── App.tsx                           # 路由配置（增加 /employees 路由）
├── api/
│   └── employees.ts                  # 员工 API 封装
├── mocks/
│   ├── browser.ts                    # MSW 浏览器配置（已有）
│   ├── handlers.ts                   # Mock handlers 汇总（追加 employee）
│   ├── employeeHandlers.ts           # 员工 CRUD Mock 实现
│   └── employeeData.ts              # 员工 Mock 初始数据
├── pages/
│   └── EmployeeListPage.tsx          # 员工列表页
├── components/
│   ├── AppLayout.tsx                 # 全局布局（增加导航项）
│   └── EmployeeFormModal.tsx         # 员工表单弹窗
└── types/
    └── index.ts                      # 类型定义（追加 Employee 类型）
```

## 关键实现决策

1. **表单复用**: 新增和编辑共用 `EmployeeFormModal`，通过 `mode` prop 区分行为
2. **工号自动生成**: Mock handler 中根据当前最大工号递增，格式 `EMP + 3位数字`
3. **部门枚举**: 前端维护部门列表常量（技术部/产品部/市场部/人力资源部/财务部），用于筛选 Select 和表单 Select
4. **分页策略**: 服务端分页（Mock 内存模拟），前端传 page + pageSize 参数
5. **状态管理**: 页面级 `useState` 管理列表数据/loading/弹窗状态，无需全局状态库
