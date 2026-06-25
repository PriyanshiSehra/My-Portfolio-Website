export interface Achievement {
  id: string;
  label: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    id: "jee-percentile",
    label: "JEE Mains Percentile",
    value: "99+",
    numericValue: 99,
    suffix: "+",
    description: "Percentile in JEE Mains 2024",
  },
  {
    id: "jee-air",
    label: "JEE Advanced AIR",
    value: "9433",
    numericValue: 9433,
    description: "All India Rank in JEE Advanced 2024",
  },
  {
    id: "leetcode",
    label: "LeetCode Problems",
    value: "170+",
    numericValue: 170,
    suffix: "+",
    description: "Problems solved on LeetCode",
  },
  {
    id: "class-10",
    label: "Class 10 Score",
    value: "98%",
    numericValue: 98,
    suffix: "%",
    description: "CBSE Board — School Topper, Rank 1",
  },
];
