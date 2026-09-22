
export const noticeInfo= async()=>{
    const res= await fetch(`${process.env.NEXT_PUBLIC_SERVER_UR}/admin/display-notice`);
    const result= await res.json();
    return result;
}