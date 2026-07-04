import React, { useCallback, useEffect, useState } from 'react';
import {
  Table,
  Button,
  Form,
  Input,
  Select,
  Space,
  Tag,
  Typography,
  Modal,
  message,
} from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { getEmployees, deleteEmployee } from '../api/employees';
import { Employee } from '../types';
import EmployeeFormModal from '../components/EmployeeFormModal';

const DEPARTMENTS = ['技术部', '产品部', '市场部', '人力资源部', '财务部'];

const EmployeeListPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  // 弹窗状态
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();

  const fetchData = useCallback(
    async (currentPage = page) => {
      setLoading(true);
      try {
        const values = form.getFieldsValue();
        const res = await getEmployees({
          keyword: values.keyword || undefined,
          department: values.department || undefined,
          page: currentPage,
          pageSize,
        });
        if (res.code === 200) {
          setData(res.data.list);
          setTotal(res.data.total);
        }
      } finally {
        setLoading(false);
      }
    },
    [form, page, pageSize]
  );

  useEffect(() => {
    fetchData(page);
  }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = () => {
    setPage(1);
    fetchData(1);
  };

  const handleReset = () => {
    form.resetFields();
    setPage(1);
    fetchData(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleAdd = () => {
    setModalMode('create');
    setEditingEmployee(undefined);
    setModalOpen(true);
  };

  const handleEdit = (record: Employee) => {
    setModalMode('edit');
    setEditingEmployee(record);
    setModalOpen(true);
  };

  const handleModalSuccess = () => {
    setModalOpen(false);
    fetchData(page);
  };

  const handleModalCancel = () => {
    setModalOpen(false);
  };

  const handleDelete = (record: Employee) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该员工吗？',
      onOk: async () => {
        const res = await deleteEmployee(record.id);
        if (res.code === 200) {
          message.success('删除成功');
          fetchData(page);
        }
      },
    });
  };

  const columns: ColumnsType<Employee> = [
    { title: '工号', dataIndex: 'employeeNo', key: 'employeeNo', width: 100 },
    { title: '姓名', dataIndex: 'name', key: 'name', width: 100 },
    { title: '部门', dataIndex: 'department', key: 'department', width: 120 },
    { title: '职位', dataIndex: 'position', key: 'position', width: 140 },
    { title: '手机号', dataIndex: 'phone', key: 'phone', width: 140 },
    { title: '入职日期', dataIndex: 'hireDate', key: 'hireDate', width: 120 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: string) =>
        status === 'active' ? (
          <Tag color="green">在职</Tag>
        ) : (
          <Tag color="red">离职</Tag>
        ),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Typography.Title level={4}>员工管理</Typography.Title>

      {/* 搜索区域 */}
      <Form form={form} layout="inline" style={{ marginBottom: 16 }}>
        <Form.Item name="keyword">
          <Input placeholder="姓名/工号" allowClear />
        </Form.Item>
        <Form.Item name="department">
          <Select
            placeholder="选择部门"
            allowClear
            style={{ width: 150 }}
            options={DEPARTMENTS.map((d) => ({ label: d, value: d }))}
          />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleSearch}
            >
              搜索
            </Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>

      {/* 操作按钮 */}
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          新增员工
        </Button>
      </div>

      {/* 数据表格 */}
      <Table<Employee>
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{
          current: page,
          pageSize,
          total,
          onChange: handlePageChange,
          showTotal: (t) => `共 ${t} 条`,
        }}
      />

      {/* 新增/编辑弹窗 */}
      <EmployeeFormModal
        open={modalOpen}
        mode={modalMode}
        initialValues={editingEmployee}
        onSuccess={handleModalSuccess}
        onCancel={handleModalCancel}
      />
    </div>
  );
};

export default EmployeeListPage;
