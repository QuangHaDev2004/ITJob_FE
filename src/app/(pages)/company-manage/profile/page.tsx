import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thông tin công ty",
  description: "Mô tả trang thông tin công ty...",
};

export default function CompanyProfilePage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="bg-white border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h1 className="font-[700] text-[20px] text-black mb-[20px]">
              Thông tin công ty
            </h1>
            <form
              action=""
              className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]"
            >
              <div className="sm:col-span-2">
                <label htmlFor="companyName" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Tên công ty *
                </label>
                <input
                  id="companyName"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="logo" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Logo
                </label>
                <input
                  id="logo"
                  type="file"
                  className="file:py-[12px] w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="city" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Thành phố
                </label>
                <div className="custom-select">
                  <select
                    name=""
                    id="city"
                    className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                  >
                    <option value="">Hà Nội</option>
                    <option value="">Đà Nẵng</option>
                    <option value="">Hồ Chí Minh</option>
                  </select>
                </div>
              </div>
              <div className="">
                <label htmlFor="address" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Địa chỉ
                </label>
                <input
                  id="address"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="companyModel" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Mô hình công ty
                </label>
                <input
                  id="companyModel"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="companyEmployee" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Quy mô công ty
                </label>
                <input
                  id="companyEmployee"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="workTime" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Thời gian làm việc
                </label>
                <input
                  id="workTime"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="workOverTime" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Làm việc ngoài giờ
                </label>
                <input
                  id="workOverTime"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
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
                <label htmlFor="description" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Mô tả chi tiết
                </label>
                <textarea
                  id="description"
                  className="w-full h-[350px] border border-[#DEDEDE] rounded-[4px] px-[20px] py-[14px] font-[500] text-[14px]
                  text-black resize-none" 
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