import { TProps } from "../types";


export function ExamLogo({ id }: TProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logos/${id}.svg`}
      width={84}
      height={40}
      alt=""
      className={
        "shrink-0 w-[4.6rem] h-10 object-contain rounded-lg p-2 " +
        (id === "ielts"
          ? "bg-[#e31837]"
          : "bg-white border border-black/10")
      }
    />
  );
}
