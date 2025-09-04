import { getStudents } from './actions/studentActions';
import Image from 'next/image';
import Link from 'next/link';
import DeleteStudentButton from './components/DeleteStudentButton';

export default async function Home() {
  const result = await getStudents();

  if (!result.success) {
    return (
      <div className="p-4 text-red-600">
        ⚠️ เกิดข้อผิดพลาด: {result.message}
      </div>
    );
  }

  const students = result.data;

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-300">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start w-full max-w-5xl bg-white shadow-lg rounded-lg p-6">

        {/* Logo ถูกลบออก */}

        <div className="flex justify-between w-full items-center">
          <h2 className="text-2xl font-semibold text-gray-800">📋 รายชื่อนักเรียน</h2>
          <Link
            href="/add_students"
            className="inline-block rounded bg-yellow-500 text-white px-4 py-2 hover:bg-yellow-600 transition duration-300"
          >
            ➕ เพิ่มนักเรียน
          </Link>
        </div>

        <div className="overflow-auto w-full mt-4">
          <table className="min-w-full table-auto border border-gray-300 text-sm rounded-lg">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th className="border px-4 py-2">ID</th>
                <th className="border px-4 py-2">ชื่อ</th>
                <th className="border px-4 py-2">คณะ</th>
                <th className="border px-4 py-2">สาขา</th>
                <th className="border px-4 py-2">อีเมล</th>
                <th className="border px-4 py-2">เบอร์โทร</th>
                <th className="border px-4 py-2">สร้างเมื่อ</th>
                <th className="border px-4 py-2">อัปเดตล่าสุด</th>
                <th className="border px-4 py-2">แก้ไข</th>
                <th className="border px-4 py-2">ลบ</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-teal-50 transition duration-300">
                    <td className="border px-4 py-2 text-center">{student.id}</td>
                    <td className="border px-4 py-2">{student.firstName} {student.lastName}</td>
                    <td className="border px-4 py-2">{student.major}</td>
                    <td className="border px-4 py-2">{student.faculty}</td>
                    <td className="border px-4 py-2">{student.email}</td>
                    <td className="border px-4 py-2">{student.phone}</td>
                    <td className="border px-4 py-2">{new Date(student.createdAt).toLocaleString()}</td>
                    <td className="border px-4 py-2">{new Date(student.updatedAt).toLocaleString()}</td>
                    <td className="border px-4 py-2 text-center">
                      <Link
                        href={`/edit_student/${student.id}`}
                        className="text-teal-600 hover:underline"
                      >
                        ✏️ แก้ไข
                      </Link>
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <DeleteStudentButton studentId={student.id} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="text-center px-4 py-4">
                    ไม่มีข้อมูลนักเรียน
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
