export type HowItWorksStep = {
  titleKey: string;
  descriptionKey: string;
  icon: "upload" | "convert" | "download";
};

export type HowItWorksContent = {
  titleKey: string;
  introKey: string;
  steps: readonly HowItWorksStep[];
};

const howItWorksContent: Record<string, HowItWorksContent> = {
  "m4a-to-mp3": {
    titleKey: "howItWorks.m4aToMp3.title",
    introKey: "howItWorks.m4aToMp3.intro",
    steps: [
      {
        titleKey: "howItWorks.m4aToMp3.step1Title",
        descriptionKey: "howItWorks.m4aToMp3.step1Description",
        icon: "upload",
      },
      {
        titleKey: "howItWorks.m4aToMp3.step2Title",
        descriptionKey: "howItWorks.m4aToMp3.step2Description",
        icon: "convert",
      },
      {
        titleKey: "howItWorks.m4aToMp3.step3Title",
        descriptionKey: "howItWorks.m4aToMp3.step3Description",
        icon: "download",
      },
    ],
  },
};

export default howItWorksContent;