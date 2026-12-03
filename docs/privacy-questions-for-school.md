# Questions to settle with the school before launch

Each question matches a highlighted `[TO AGREE: ...]` in `app/privacy/page.tsx`
(search for "TO AGREE"). Replace every one before real students sign in.

1. **Who is the data controller?** The school, or you? If you are building this
   for the school, you are probably their processor and need a written data
   processing agreement with them.
2. **What is the lawful basis?** Public task, legitimate interest, or consent?
   This decides whether consent is needed at all.
3. **Is parental consent required?** The digital age of consent is 13 in
   Portugal (16 in some other countries). If it applies, who collects it (the
   school, with the enrolment forms?) and where is it recorded?
4. **Does the school have a data protection officer or privacy contact?** Whose
   email goes on the page for questions and requests?
5. **How long do we keep student data?** Suggestion: delete each class at the
   end of the school year. Also ask about backups and host logs.
6. **Who gets admin access?** Today there is one shared admin login. Which
   teachers need access, and is the school fine with all of them seeing every
   student's answers?
7. **Where may the data be hosted?** Does the school need it inside the EU?
   Which provider (Supabase/Vercel/own server) and which region?
8. **Who handles requests** to see, correct or delete a student's data, and how
   fast? Looplane can delete a student from the admin screen.
9. **Do students use their school email or a personal one?** Personal emails
   of minors are more sensitive; school ones may follow the school's policy.
10. **Does the school have its own privacy-notice wording** or a template it
    wants used, and who approves the final text?
11. **How are students and parents told** about Looplane and the notice (letter,
    class, first lesson)?
12. **Which supervisory authority** should the notice name for complaints?
    (Portugal: CNPD.)

Not legal advice: have the school's DPO or a lawyer review the final notice.
