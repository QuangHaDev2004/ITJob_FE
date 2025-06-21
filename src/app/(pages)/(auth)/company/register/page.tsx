import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng ký (Nhà tuyển dụng)",
  description: "Mô tả trang đăng ký (Nhà tuyển dụng)...",
};

export default function CompanyRegisterPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="max-w-[602px] mx-auto border border-[#DEDEDE] rounded-[8px] px-[20px] py-[50px]">
            <h1 className="font-[700] text-[20px] text-center mb-[20px]">
              Đăng ký (Nhà tuyển dụng)
            </h1>
            <form action="" className="grid grid-cols-1 gap-[15px]">
              <div className="">
                <label htmlFor="companyName" className="font-[500] text-[14px] block mb-[5px]">
                  Tên công ty *
                </label>
                <input
                  type="text"
                  id="companyName"
                  className="border border-[#DEDEDE] rounded-[4px] w-full h-[46px] px-[20px] font-[500] text-[14px]"
                />
              </div>
              <div className="">
                <label htmlFor="email" className="font-[500] text-[14px] block mb-[5px]">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  className="border border-[#DEDEDE] rounded-[4px] w-full h-[46px] px-[20px] font-[500] text-[14px]"
                />
              </div>
              <div className="">
                <label htmlFor="password" className="font-[500] text-[14px] block mb-[5px]">
                  Mật khẩu *
                </label>
                <input
                  type="password"
                  id="password"
                  className="border border-[#DEDEDE] rounded-[4px] w-full h-[46px] px-[20px] font-[500] text-[14px]"
                />
              </div>
              <button className="bg-[#0088FF] rounded-[4px] h-[48px] font-[700] text-[16px] text-white cursor-pointer">
                Đăng ký
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}