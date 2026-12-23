export type City = {id:string;name:string;province:string};
export type Duration = "lt1"|"1to3"|"gt3";
export const destinationOptions = ["Semarang","Solo","Surabaya"] as const;
export const durationOptions: {value:Duration;label:string}[] = [
  {value:"lt1",label:"Kurang dari 1 tahun"},
  {value:"1to3",label:"1–3 tahun"},
  {value:"gt3",label:"Lebih dari 3 tahun"},
];
export function durationLabel(value:string|null|undefined) {
  return durationOptions.find(option=>option.value===value)?.label ?? "—";
}
