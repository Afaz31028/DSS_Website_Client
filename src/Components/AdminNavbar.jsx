"use client";
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  Label,
} from "@heroui/react";
import Link from "next/link";
import React from "react";
import { FaHome, FaRegAddressCard } from "react-icons/fa";
import { GrGallery } from "react-icons/gr";
import { MdNotes, MdOutlineDescription } from "react-icons/md";

const AdminNabvar = () => {
  const addMenus = [
    {
      name: "Add Notice",
      path: "/admin/dashboard/add_notice",
    },
    {
      name: "Add Banner",
      path: "/admin/dashboard/add-banner",
    },
    {
      name: "Add Member",
      path: "/admin/dashboard/add-member",
    },
    {
      name: "Add Photo",
      path: "/admin/dashboard/add-photo",
    },
  ];
  const deleteMenus=[
    {name: "Delete Banner", path:"/admin/dashboard/delete/banner"},
    {name: "Delete Photo", path:"/admin/dashboard/delete/photo"},
    {name: "Delete Member", path:"/admin/dashboard/delete/member"},

  ]

  return (
    <div className="flex justify-around items-center px-8 md:px-25 py-4 bg-slate-950 border-b border-slate-800 shadow-xl sticky top-0 z-50">
      <div>
        <Link href={"/"}>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent tracking-widest">
            DSS
          </h1>
        </Link>
      </div>
      <div className="flex justify-center gap-6 items-center">
        <Dropdown
          placement="bottom-end"
          classNames={{
            content:
              "p-2 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl shadow-emerald-950/30 min-w-[220px]",
          }}
        >
          <Button
            aria-label="Menu"
            variant="secondary"
            className="bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 font-semibold px-5 py-2.5 rounded-xl border border-slate-800 hover:border-emerald-500/40 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 active:scale-95 cursor-pointer"
          >
            Add Actions
          </Button>
          <Dropdown.Popover>
            <DropdownMenu
              aria-label="Admin Actions"
              className="p-1 flex flex-col gap-1.5"
            >
              {addMenus.map((item, index) => (
                <DropdownItem
                  key={index}
                  as={Link}
                  href={item.path}
                  startContent={
                    <span className="text-emerald-400 group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </span>
                  }
                  textValue={item.name}
                  className="group p-2.5 rounded-xl text-black hover:text-emerald-300 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all duration-200 font-medium text-sm tracking-wide"
                >
                  {item.name}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown.Popover>
        </Dropdown>
         <Dropdown
          placement="bottom-end"
          classNames={{
            content:
              "p-2 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl shadow-emerald-950/30 min-w-[220px]",
          }}
        >
          <Button
            aria-label="Menu"
            variant="secondary"
            className="bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 font-semibold px-5 py-2.5 rounded-xl border border-slate-800 hover:border-emerald-500/40 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 active:scale-95 cursor-pointer"
          >
            Delete Actions
          </Button>
          <Dropdown.Popover>
            <DropdownMenu
              aria-label="Admin Actions"
              className="p-1 flex flex-col gap-1.5"
            >
              {deleteMenus.map((item, index) => (
                <DropdownItem
                  key={index}
                  as={Link}
                  href={item.path}
                  startContent={
                    <span className="text-emerald-400 group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </span>
                  }
                  textValue={item.name}
                  className="group p-2.5 rounded-xl text-black hover:text-emerald-300 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all duration-200 font-medium text-sm tracking-wide"
                >
                  {item.name}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </div>
  );
};

export default AdminNabvar;
