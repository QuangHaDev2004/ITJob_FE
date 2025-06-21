import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thêm mới công việc",
  description: "Mô tả trang thêm mới công việc...",
};


export default function CompanyManageJobCreatePage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="bg-white border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-[20px] mb-[20px]">
              <h1 className="sm:w-auto w-full font-[700] text-[20px]">
                Thêm mới công việc
              </h1>
              <Link href="#" className="font-[400] text-[14px] text-[#0088FF] underline">
                Quay lại danh sách
              </Link>
            </div>
            <form
              action=""
              className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]"
            >
              <div className="sm:col-span-2">
                <label htmlFor="title" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Tên công việc *
                </label>
                <input
                  id="title"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="salaryMin" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Mức lương tối thiểu ($)
                </label>
                <input
                  id="salaryMin"
                  type="number"
                  name=""
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="salaryMax" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Mức lương tối đa ($)
                </label>
                <input
                  id="salaryMax"
                  type="number"
                  name=""
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="">
                <label htmlFor="position" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Cấp bậc *
                </label>
                <div className="custom-select">
                  <select
                    name=""
                    id="position"
                    className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                  >
                    <option value="">Intern</option>
                    <option value="">Fresher</option>
                    <option value="">Junior</option>
                    <option value="">Middle</option>
                    <option value="">Senior</option>
                    <option value="">Manager</option>
                  </select>
                </div>
              </div>
              <div className="">
                <label htmlFor="workingForm" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Hình thức làm việc *
                </label>
                <div className="custom-select">
                  <select
                    name=""
                    id="workingForm"
                    className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                  >
                    <option value="">Tại văn phòng</option>
                    <option value="">Làm việc tại nhà</option>
                    <option value="">Linh hoạt</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="technologies" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Các công nghệ
                </label>
                <input
                  id="technologies"
                  name="technologies"
                  type="text"
                  className="w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="images" className="font-[500] text-[14px] text-black mb-[5px] block">
                  Danh sách ảnh *
                </label>
                <input
                  id="images"
                  type="file"
                  className="file:py-[12px] w-full border border-[#DEDEDE] rounded-[4px] px-[20px] h-[46px] font-[500] text-[14px] text-black"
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
                  Tạo mới
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}