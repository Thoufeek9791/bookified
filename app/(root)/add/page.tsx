import AddBookForm from "@/components/AddBookForm";

export default function AddNewBookPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F4E9' }}>
      {/* Main Content */}
      <div className="max-w-[720px] mx-auto px-5 pt-[100px] pb-20">
        {/* Header */}
        <div className="flex flex-col gap-5 mb-10">
          <h1 className="font-serif font-semibold text-[48px] leading-[54px] tracking-[-0.02em] text-black">
            Add a New Book
          </h1>
          <p className="font-sans font-normal text-[20px] leading-[28px] text-[#3D485E] max-w-[511px]">
            Upload a PDF to generate your interactive interview
          </p>
        </div>
        
        <AddBookForm />
      </div>
    </div>
  );
}
