export type DetailPageTheme = {
  headerClassName: string;
  iconClassName: string;
  cardToneClassName: string;
};

export const detailPageThemes = {
  sports: {
    headerClassName:
      "border-sky-200/70 bg-gradient-to-r from-sky-200/60 to-emerald-200/60",
    iconClassName: "text-emerald-700",
    cardToneClassName: "border-emerald-200/70",
  },
  summerAssignments: {
    headerClassName:
      "border-amber-200/70 bg-gradient-to-r from-amber-200/60 to-yellow-200/60",
    iconClassName: "text-amber-700",
    cardToneClassName: "border-amber-200/70",
  },
  artAndCraft: {
    headerClassName:
      "border-fuchsia-200/70 bg-gradient-to-r from-fuchsia-200/50 to-pink-200/60",
    iconClassName: "text-fuchsia-700",
    cardToneClassName: "border-fuchsia-200/70",
  },
  summerTour: {
    headerClassName:
      "border-sky-200/70 bg-gradient-to-r from-sky-200/60 to-cyan-200/60",
    iconClassName: "text-cyan-700",
    cardToneClassName: "border-cyan-200/70",
  },
} satisfies Record<string, DetailPageTheme>;
