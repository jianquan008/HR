import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Select, DatePicker, message } from 'antd';
import dayjs from 'dayjs';
import { createEmployee, updateEmployee } from '../api/employees';
import { Employee } from '../types';

const DEPARTMENTS = ['技术部', '产品部', '市场部', '人力资源部', '财务部'];

interface EmployeeFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialValues?: Employee;
  onSuccess: () => void;
  onCancel: () => void;
}

const EmployeeFormModal: React.FC<EmployeeFormModalProps> = ({
  open,
  mode,
  initialValues,
  onSuccess,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && mode === 'edit' && initialValues) {
      form.setFieldsValue({
        ...initialValues,
        hireDate: initialValues.hireDate ? dayjs(initialValues.hireDate) : undefined,
      });
    }
  }, [open, mode, initialValues, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const submitData = {
        ...values,
        hireDate: values.hireDate.format('YYYY-MM-DD'),
      };

      if (mode === 'create') {
        const res = await createEmployee(submitData);
        if (res.code === 200) {
          message.success('新增员工成功');
          onSuccess();
        }
      } else {
        const res = await updateEmployee(initialValues!.id, submitData);
        if (res.code === 200) {
          message.success('编辑员工成功');
          onSuccess();
        }
      }
    } catch {
      // 校验失败，不处理
    } finally {
      setLoading(false);
    }
  };

  const handleAfterClose = () => {
    form.resetFields();
  };

  return (
    <Modal
      title={mode === 'create' ? '新增员工' : '编辑员工'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      afterClose={handleAfterClose}
      destroyOnClose={false}
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          name="name"
          label="姓名"
          rules={[{ required: true, message: '请输入姓名' }]}
        >
          <Input placeholder="请输入姓名" />
        </Form.Item>

        <Form.Item
          name="department"
          label="部门"
          rules={[{ required: true, message: '请选择部门' }]}
        >
          <Select
            placeholder="请选择部门"
            options={DEPARTMENTS.map((d) => ({ label: d, value: d }))}
          />
        </Form.Item>

        <Form.Item
          name="position"
          label="职位"
          rules={[{ required: true, message: '请输入职位' }]}
        >
          <Input placeholder="请输入职位" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="手机号"
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' },
          ]}
        >
          <Input placeholder="请输入手机号" />
        </Form.Item>

        <Form.Item
          name="email"
          label="邮箱"
          rules={[{ type: 'email', message: '邮箱格式不正确' }]}
        >
          <Input placeholder="请输入邮箱（选填）" />
        </Form.Item>

        <Form.Item
          name="hireDate"
          label="入职日期"
          rules={[{ required: true, message: '请选择入职日期' }]}
        >
          <DatePicker style={{ width: '100%' }} placeholder="请选择入职日期" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EmployeeFormModal;
