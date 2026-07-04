import { http, HttpResponse, delay } from 'msw';
import { employees, getNextId, getNextEmployeeNo } from './employeeData';
import { Employee } from '../types';

export const employeeHandlers = [
  // GET /api/employees - 列表查询（支持搜索、筛选、分页）
  http.get('/api/employees', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const keyword = url.searchParams.get('keyword') || '';
    const department = url.searchParams.get('department') || '';
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10', 10);

    let filtered = [...employees];

    if (keyword) {
      const kw = keyword.toLowerCase();
      filtered = filtered.filter(
        (emp) =>
          emp.name.toLowerCase().includes(kw) ||
          emp.employeeNo.toLowerCase().includes(kw)
      );
    }

    if (department) {
      filtered = filtered.filter((emp) => emp.department === department);
    }

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const list = filtered.slice(start, start + pageSize);

    return HttpResponse.json({
      code: 200,
      data: { list, total, page, pageSize },
      message: 'success',
    });
  }),

  // POST /api/employees - 新增员工
  http.post('/api/employees', async ({ request }) => {
    await delay(300);
    const body = (await request.json()) as Partial<Employee>;

    const newEmployee: Employee = {
      id: getNextId(),
      employeeNo: getNextEmployeeNo(),
      name: body.name || '',
      department: body.department || '',
      position: body.position || '',
      phone: body.phone || '',
      email: body.email || '',
      hireDate: body.hireDate || '',
      status: 'active',
    };

    employees.unshift(newEmployee);

    return HttpResponse.json({
      code: 200,
      data: newEmployee,
      message: 'success',
    });
  }),

  // PUT /api/employees/:id - 更新员工
  http.put('/api/employees/:id', async ({ params, request }) => {
    await delay(300);
    const { id } = params;
    const body = (await request.json()) as Partial<Employee>;
    const index = employees.findIndex((emp) => emp.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { code: 404, data: null, message: '员工不存在' },
        { status: 404 }
      );
    }

    employees[index] = { ...employees[index], ...body };

    return HttpResponse.json({
      code: 200,
      data: employees[index],
      message: 'success',
    });
  }),

  // DELETE /api/employees/:id - 删除员工
  http.delete('/api/employees/:id', async ({ params }) => {
    await delay(300);
    const { id } = params;
    const index = employees.findIndex((emp) => emp.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { code: 404, data: null, message: '员工不存在' },
        { status: 404 }
      );
    }

    employees.splice(index, 1);

    return HttpResponse.json({
      code: 200,
      data: null,
      message: 'success',
    });
  }),
];
