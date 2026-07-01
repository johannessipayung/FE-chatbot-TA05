import { Stars } from "@/assets/stars";

type PropsType = {
  text: string;
};

export function Subheading({ text }: PropsType) {
  return (
    <div className="rounded-full mb-8 max-w-fit mx-auto bg-gradient-to-r from-blue-400 to-blue-600 p-0.5 relative z-10">
      <div className="bg-[#0f172a] py-2 text-sm items-center gap-2 px-5 inline-flex text-white rounded-full">
        <Stars />
        <p>{text}</p>
      </div>
    </div>
  );
}
