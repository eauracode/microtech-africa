// Static imports give next/image the real width and height, so photos keep the design's layout.
import fourFriends from "@/public/images/four-friends.jpg";
import heroFist from "@/public/images/hero-fist.jpg";
import instructor from "@/public/images/instructor.jpg";
import onlineClass from "@/public/images/online-class.jpg";
import scholarshipHero from "@/public/images/scholarship-hero.jpg";
import studentAfro from "@/public/images/student-afro.jpg";
import studentBraids from "@/public/images/student-braids.jpg";
import studentGlasses from "@/public/images/student-glasses.jpg";
import studentHijab from "@/public/images/student-hijab.jpg";
import studentHoodie from "@/public/images/student-hoodie.jpg";
import trackAgenticAi from "@/public/images/track-agentic-ai.jpg";
import trackAiAutomation from "@/public/images/track-ai-automation.jpg";
import trackAiContent from "@/public/images/track-ai-content.jpg";
import trackAiWeb from "@/public/images/track-ai-web.jpg";
import trackCrm from "@/public/images/track-crm.jpg";
import trackCustomerService from "@/public/images/track-customer-service.jpg";
import trackDataAnalytics from "@/public/images/track-data-analytics.jpg";
import trackDigitalMarketing from "@/public/images/track-digital-marketing.jpg";
import trackFullStack from "@/public/images/track-full-stack.jpg";
import trackProjectManagement from "@/public/images/track-project-management.jpg";
import trackSql from "@/public/images/track-sql.jpg";
import trackVideoEditing from "@/public/images/track-video-editing.jpg";
import trackVirtualAssistant from "@/public/images/track-virtual-assistant.jpg";
import tracksHero from "@/public/images/tracks-hero.jpg";
import twoStudents from "@/public/images/two-students.jpg";

export const IMAGES = {
  "four-friends": fourFriends,
  "hero-fist": heroFist,
  "instructor": instructor,
  "online-class": onlineClass,
  "scholarship-hero": scholarshipHero,
  "student-afro": studentAfro,
  "student-braids": studentBraids,
  "student-glasses": studentGlasses,
  "student-hijab": studentHijab,
  "student-hoodie": studentHoodie,
  "track-agentic-ai": trackAgenticAi,
  "track-ai-automation": trackAiAutomation,
  "track-ai-content": trackAiContent,
  "track-ai-web": trackAiWeb,
  "track-crm": trackCrm,
  "track-customer-service": trackCustomerService,
  "track-data-analytics": trackDataAnalytics,
  "track-digital-marketing": trackDigitalMarketing,
  "track-full-stack": trackFullStack,
  "track-project-management": trackProjectManagement,
  "track-sql": trackSql,
  "track-video-editing": trackVideoEditing,
  "track-virtual-assistant": trackVirtualAssistant,
  "tracks-hero": tracksHero,
  "two-students": twoStudents,
} as const;

export type ImageName = keyof typeof IMAGES;
