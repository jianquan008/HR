import { Employee, EmployeeListResponse, ApiResponse } from '../types';

interface GetEmployeesParams {
  keyword?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}

export async function getEmployees(
  params: GetEmployeesParams = {}
): Promise<EmployeeListResponse> {
  const searchParams = new URLSearchParams();
  if (params.keyword) searchParams.set('keyword', params.keyword);
  if (params.department) searchParams.set('department', params.department);
  searchParams.set('page', String(params.page || 1));
  searchParams.set('pageSize', String(params.pageSize || 10));

  const response = await fetch(`/api/employees?${searchParams.toString()}`);
  return response.json();
}

export async function createEmployee(
  data: Omit<Employee, 'id' | 'employeeNo' | 'status'>
): Promise<ApiResponse<Employee>> {
  const response = await fetch('/api/employees', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateEmployee(
  id: string,
  data: Partial<Employee>
): Promise<ApiResponse<Employee>> {
  const response = await fetch(`/api/employees/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteEmployee(
  id: string
): Promise<ApiResponse<null>> {
  const response = await fetch(`/api/employees/${id}`, {
    method: 'DELETE',
  });
  return response.json();
}
