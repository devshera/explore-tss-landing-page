# Finish the field layout inside LeadConnector

> **Update (v1.1.0, 2026-12-05):** The page is now multi-destination ("Explore TSS"). The form already has a required *Choose Your Destinations* single dropdown (CRM field `contact.choose_your_destinations`) with all 10 countries, and the page preselects it through the query key `single_dropdown_5cla`. To style the "Submission in progress" resume dialog, paste `leadconnector-resume-dialog.css` into the form's Custom CSS; to remove the dialog, turn off the form's save-and-exit / save-progress setting. The notes below were written for the earlier Malaysia-only page and are kept for the field-layout steps only.

The landing page now follows the reference: narrow Malaysia banner, a single full-width white form card, matching heading and introduction, lavender divider, and curved bottom decoration. The original live form integration remains intact.

An iframe is a separate website. CSS in the landing page cannot change the fields inside the LeadConnector iframe. The current live form differs from the image: its radio choices are vertical, its name is one Full Name field, the phone country defaults to the US, and its Submit button spans the field width. These settings were not changed remotely.

To finish matching the supplied image:

1. Open the existing form with ID `ohTrjN49w9f8qJ3mv5ea` in your LeadConnector form editor.
2. If the editor offers custom CSS, paste `leadconnector-reference.css` into that form's CSS setting. Otherwise use the form editor's corresponding typography, width, spacing, radio-layout, and button controls. The stylesheet targets the public markup observed on 2 November 2026 and must be reviewed in the form editor's preview before saving; it has not been applied or validated inside the live form.
3. Set the education choices to the reference order: Bachelor's, Master's, Diploma, HSC, A-Level. Preserve their CRM field mapping.
4. For the reference's two name boxes, configure mapped First Name and Last Name fields in place of the current single Full Name input. CSS alone cannot split or map a field.
5. Set the default phone country to Bangladesh and check that your chosen phone validation accepts the intended Bangladesh format. Match the passing-year help and age range in the editor if those requirements are intended for this campaign.
6. Keep the existing contact-consent checkbox and any necessary spam protection. The reference omits these, but removing working consent or protection is not necessary for the visual layout.
7. Preview both desktop and mobile. Submit one owner-controlled test lead and confirm receipt, field mapping, notifications, attribution, and the confirmation experience.

The included stylesheet is a starting point for the existing form, not a substitute for form-editor access. It does not contain a new submission endpoint or change the landing page's working connection.
