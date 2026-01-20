import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Khoa Y YCP</h1>
      <p className="text-sm text-gray-700">
        Ứng dụng ôn tập: thi thử trắc nghiệm theo môn/chủ đề, xem bài giảng & giáo trình, và hỏi AI hỗ trợ.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Link href="/practice" className="border rounded-lg p-4 hover:bg-gray-50">
          <div className="font-semibold">Thi thử</div>
          <div className="text-sm text-gray-600">Chọn môn, số câu, thời gian</div>
        </Link>
        <Link href="/materials" className="border rounded-lg p-4 hover:bg-gray-50">
          <div className="font-semibold">Bài giảng & giáo trình</div>
          <div className="text-sm text-gray-600">PDF, hình ảnh, mô hình 3D, liên kết</div>
        </Link>
        <Link href="/ai" className="border rounded-lg p-4 hover:bg-gray-50">
          <div className="font-semibold">AI hỗ trợ học</div>
          <div className="text-sm text-gray-600">Giải thích, chữa câu hỏi, gợi ý ôn tập</div>
        </Link>
      </div>
    </div>
  );
}
