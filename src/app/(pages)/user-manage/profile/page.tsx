import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thông tin cá nhân",
  description: "Mô tả trang thông tin cá nhân...",
};

export default function UserManageProfilePage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="bg-white border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h1 className="font-[700] text-[20px] mb-[20px]">
              Thông tin cá nhân
            </h1>
            <form
              action=""
              className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]"
            >
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Họ tên *
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="avatar" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Avatar
                </label>
                <input
                  id="avatar"
                  type="file"
                  accept="image/*" 
                  className="file:py-[12px] w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="email" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="phone" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Số điện thoại *
                </label>
                <input
                  id="phone"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <button className="bg-[#0088FF] px-[20px] rounded-[4px] h-[48px] font-[700] text-[16px] text-white cursor-pointer">
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}