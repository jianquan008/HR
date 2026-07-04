import { Employee } from '../types';

export let employees: Employee[] = [
  { id: '1', employeeNo: 'EMP001', name: '张三', department: '技术部', position: '前端工程师', phone: '13800138001', email: 'zhangsan@company.com', hireDate: '2022-03-15', status: 'active' },
  { id: '2', employeeNo: 'EMP002', name: '李四', department: '技术部', position: '后端工程师', phone: '13800138002', email: 'lisi@company.com', hireDate: '2022-05-20', status: 'active' },
  { id: '3', employeeNo: 'EMP003', name: '王五', department: '产品部', position: '产品经理', phone: '13800138003', email: 'wangwu@company.com', hireDate: '2021-08-10', status: 'active' },
  { id: '4', employeeNo: 'EMP004', name: '赵六', department: '市场部', position: '市场专员', phone: '13800138004', email: 'zhaoliu@company.com', hireDate: '2023-01-05', status: 'active' },
  { id: '5', employeeNo: 'EMP005', name: '孙七', department: '人力资源部', position: 'HR经理', phone: '13800138005', email: 'sunqi@company.com', hireDate: '2020-11-22', status: 'active' },
  { id: '6', employeeNo: 'EMP006', name: '周八', department: '财务部', position: '财务主管', phone: '13800138006', email: 'zhouba@company.com', hireDate: '2021-03-01', status: 'active' },
  { id: '7', employeeNo: 'EMP007', name: '吴九', department: '技术部', position: '测试工程师', phone: '13800138007', email: 'wujiu@company.com', hireDate: '2022-07-18', status: 'active' },
  { id: '8', employeeNo: 'EMP008', name: '郑十', department: '产品部', position: 'UI设计师', phone: '13800138008', email: 'zhengshi@company.com', hireDate: '2023-02-14', status: 'active' },
  { id: '9', employeeNo: 'EMP009', name: '冯十一', department: '市场部', position: '市场经理', phone: '13800138009', email: 'fengshiyi@company.com', hireDate: '2021-06-30', status: 'active' },
  { id: '10', employeeNo: 'EMP010', name: '陈十二', department: '技术部', position: '架构师', phone: '13800138010', email: 'chenshier@company.com', hireDate: '2020-09-01', status: 'active' },
  { id: '11', employeeNo: 'EMP011', name: '楚十三', department: '人力资源部', position: 'HR专员', phone: '13800138011', email: 'chushisan@company.com', hireDate: '2023-04-10', status: 'active' },
  { id: '12', employeeNo: 'EMP012', name: '魏十四', department: '财务部', position: '会计', phone: '13800138012', email: 'weishisi@company.com', hireDate: '2022-11-08', status: 'inactive' },
  { id: '13', employeeNo: 'EMP013', name: '蒋十五', department: '技术部', position: '运维工程师', phone: '13800138013', email: 'jiangshiwu@company.com', hireDate: '2023-06-20', status: 'active' },
  { id: '14', employeeNo: 'EMP014', name: '沈十六', department: '产品部', position: '产品助理', phone: '13800138014', email: 'shenshiliu@company.com', hireDate: '2023-08-01', status: 'active' },
  { id: '15', employeeNo: 'EMP015', name: '韩十七', department: '市场部', position: '品牌专员', phone: '13800138015', email: 'hanshiqi@company.com', hireDate: '2022-12-25', status: 'inactive' },
  { id: '16', employeeNo: 'EMP016', name: '杨十八', department: '技术部', position: '数据工程师', phone: '13800138016', email: 'yangshiba@company.com', hireDate: '2023-03-15', status: 'active' },
];

let nextId = 17;
let nextEmpNo = 17;

export function getNextId(): string {
  return String(nextId++);
}

export function getNextEmployeeNo(): string {
  const no = `EMP${String(nextEmpNo).padStart(3, '0')}`;
  nextEmpNo++;
  return no;
}

export function setEmployees(data: Employee[]) {
  employees = data;
}
