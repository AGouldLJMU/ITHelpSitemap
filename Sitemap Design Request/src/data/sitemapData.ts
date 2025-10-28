export interface SitemapItem {
  id: string;
  title: string;
  children?: SitemapItem[];
}

export const sitemapData: SitemapItem = {
  id: "root",
  title: "IT Services",
  children: [
    {
      id: "upgrading",
      title: "Upgrading staff PCs to Office 365"
    },
    {
      id: "welcome",
      title: "Welcome new students"
    },
    {
      id: "own-computer",
      title: "Using your own computer"
    },
    {
      id: "azure-virtual",
      title: "Azure Virtual Desktop"
    },
    {
      id: "user-accounts",
      title: "User accounts and security",
      children: [
        { id: "account-exp", title: "Account expiration" },
        { id: "account-lock", title: "Account lockouts" },
        { id: "activating", title: "Activating your account" },
        { id: "changing-pass", title: "Changing your password" },
        { id: "computing-def", title: "Computing Account Definition and Entitlements" },
        { id: "keeping-secure", title: "Keeping your account secure" },
        { id: "multi-device", title: "Multi Device Application Management" },
        { id: "managing-online", title: "Managing your account online" },
        { id: "pass-advice", title: "Password advice" },
        { id: "reset-pass", title: "Resetting a Forgotten Password" },
        { id: "security-qa", title: "Setting security questions and answers" },
        { id: "staff-profiles", title: "Staff Profiles" },
        { id: "windows-11", title: "Windows 11" }
      ]
    },
    {
      id: "software",
      title: "Software for Staff and Students",
      children: [
        { id: "adobe-cloud", title: "Adobe Creative Cloud" },
        { id: "arcgis", title: "ArcGIS" },
        { id: "dl-ms", title: "Downloading Microsoft Software" },
        { id: "efb", title: "Electronic Feedback Software" },
        { id: "endnote-desk", title: "Endnote Desktop" },
        { id: "endnote-mac", title: "Endnote for Mac" },
        { id: "endnote-online", title: "Endnote Online" },
        { id: "endnote-x9", title: "Endnote X9" },
        { id: "git", title: "Git" },
        { id: "matlab", title: "MATLAB" },
        { id: "mendeleev", title: "Mendeleev" },
        { id: "minitab", title: "Minitab" },
        { id: "nudist", title: "NUD IST M6" },
        { id: "nvivo", title: "NVivo" },
        { id: "nvivo-mac", title: "NVivo for MAC" },
        { id: "o365-staff", title: "Office 365 for Staff and Students" },
        { id: "o365-pro", title: "Office 365 ProPlus" },
        { id: "qsr", title: "QSR Software" },
        { id: "solidworks", title: "Solidworks Academic Version" },
        { id: "spss-analytics", title: "SPSS-Analytics Software" },
        { id: "spss", title: "SPSS" },
        { id: "spss-amos", title: "SPSS AMOS Add-In" },
        { id: "vhiro", title: "Vhiro Power 2008" },
        { id: "nvivo-bk", title: "NVivo backup" },
        { id: "nvivo-mac-bk", title: "NVivo for MAC backup" },
        { id: "spss-analytics-bk", title: "SPSS-Analytics backup" },
        { id: "spss-bk", title: "SPSS backup" }
      ]
    },
    {
      id: "wifi",
      title: "Accessing Wi-Fi (Eduroam)"
    },
    {
      id: "email-mobile",
      title: "Email and mobile devices",
      children: [
        {
          id: "outlook-guide",
          title: "Microsoft Office Outlook Guide",
          children: [
            { id: "diary", title: "Diary and Scheduling facilities" },
            { id: "room-book", title: "Room bookings" },
            { id: "sharing-outlook", title: "Sharing outlook information with others" },
            { id: "ooo", title: "Out of Office activembox" },
            { id: "recall", title: "Recall sent emails" },
            { id: "email-pub", title: "Email address publication advice" },
            { id: "outlook-rules", title: "Organizing your email messages using Outlook Rules" }
          ]
        },
        { id: "junk-email", title: "Dealing with Junk Email" },
        { id: "smartphones", title: "Email on Smartphones and Tablets" },
        { id: "exchange", title: "Exchange Offline Email Migration" },
        { id: "delegates", title: "Managing Delegates" },
        { id: "namecoach", title: "NameCoach" },
        { id: "printing", title: "Printing emails directly" },
        { id: "prevent-errors", title: "Prevent Email Errors" },
        {
          id: "proofpoint",
          title: "Proofpoint Anti-Spam software",
          children: [
            { id: "pp-plugins", title: "Proofpoint Outlook Plugins" }
          ]
        },
        {
          id: "dist-listserve",
          title: "Distribution and Listserve email Lists",
          children: [
            {
              id: "listserve",
              title: "Listserve Mailing Lists",
              children: [
                { id: "ls-commands", title: "Listserve Conventions and Commands" }
              ]
            }
          ]
        },
        { id: "dist-lists", title: "Distribution Lists" }
      ]
    },
    {
      id: "it-equipment",
      title: "IT equipment",
      children: [
        { id: "purchasing", title: "Staff IT Purchasing Guide" },
        { id: "lru", title: "LRU Anyplace" },
        { id: "green-comp", title: "Green computing" }
      ]
    },
    {
      id: "front-class",
      title: "Front of class instructions and troubleshooting"
    },
    {
      id: "user-guides",
      title: "User guides and training guides",
      children: [
        { id: "adobe-guide", title: "Adobe Creative Cloud" },
        { id: "profile-pic", title: "Changing your Microsoft profile picture" },
        { id: "conn-problems", title: "Connection problems on LRU Anyplace laptops" },
        { id: "digital-skills", title: "Digital Skills" },
        { id: "getting-help", title: "Getting help" },
        { id: "guides-mac-uni", title: "Guides for Mac and University Systems" },
        { id: "managing-work", title: "Managing your work" },
        { id: "office-2016", title: "Microsoft Office 2016" },
        { id: "new-uni", title: "New to University" },
        { id: "tel-training", title: "Telephone Training Videos" },
        { id: "training-guides", title: "Training Guides for Popular Software" },
        { id: "upgrades", title: "Upgrades and Rollouts" },
        {
          id: "teams",
          title: "Using Microsoft Teams",
          children: [
            { id: "recording", title: "Recording Meetings and Producing Transcripts in Teams" }
          ]
        },
        { id: "timetable", title: "Using My Timetable" }
      ]
    },
    {
      id: "disabled",
      title: "Facilities for Disabled Users"
    },
    {
      id: "hosting",
      title: "Hosting Services",
      children: [
        { id: "web-hosting", title: "Website and Database Hosting" },
        { id: "vm-hosting", title: "Virtual Machines Hosting" }
      ]
    },
    {
      id: "storing",
      title: "Storing and sharing your data",
      children: [
        { id: "pfs", title: "Personal File Storage" },
        { id: "onedrive", title: "OneDrive" },
        { id: "pfs-it2", title: "Personal File Storage on IT2" },
        { id: "nas", title: "NAS" },
        { id: "moving-files", title: "Moving files" },
        { id: "laptop-temp", title: "Laptop's use temporary storage for students" },
        { id: "sharepoint", title: "SharePoint" },
        { id: "storage-nas1", title: "Standard Storage NAS1" }
      ]
    }
  ]
};
