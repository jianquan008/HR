export interface Employee {
  id: string;
  employeeNo: string;
  name: string;
  department: string;
  position: string;
  phone: string;
  email?: string;
  hireDate: string;
  status: 'active' | 'inactive';
}

export interface EmployeeListResponse {
  code: number;
  data: {
    list: Employee[];
    total: number;
    page: number;
    pageSize: number;
  };
  message: string;
}

export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}
