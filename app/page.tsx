export default function Home() {
  const student = {
    name: "Rabiya",
    rollNumber: "2400030478",
    info: "BTech student. Studying ECE. Interested in app development using Next.js and Python.",
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-96">
        <h1 className="text-2xl font-bold text-center mb-4">🎓 Student Information</h1>
        <p className="text-gray-800 text-lg"><strong>Name:</strong> {student.name}</p>
        <p className="text-gray-800 text-lg"><strong>Roll Number:</strong> {student.rollNumber}</p>
        <p className="text-gray-600 mt-2 text-base">{student.info}</p>
      </div>
    </main>
  );
}
