import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";

function Requirements() {
  const docsRef = useRef(null);

  const docs = [
    {
      id: 'sog',
      title: 'Summary of Grades (SOG)',
      requirements: ['Print receipt proof of payment (₱100)'],
      procedure: [
        "Email your appointment request to mganda@icct.edu.ph (include: full name, student number, course, year level, purpose).",
        'Wait for an email reply with your appointment.',
        'On the scheduled date, proceed to window 6-7.',
        'Bring payment receipt and line up at window 6-7.'
      ]
    },
    {
      id: 'tor',
      title: 'Transcript of Records (TOR)',
      requirements: [
        'Filled REQUEST Google Form (link provided via confirmation email)',
        'Payment of document fee at authorized payment centers',
        'Payment reference: student name and student ID with "RO" suffix (e.g., 201812345RO)',
        'Proof of payment attached to Google Form or emailed',
        'Original documents when claiming or for CAV'
      ],
      procedure: [
        'Fill out the REQUEST Google Form (link will be provided via email).',
        'Registrar will send a confirmation email with instructions and fees.',
        'Settle document fees using specified payment method and format the account number correctly.',
        'Submit proof of payment via the Google Form or email.',
        'Processing period: within 30–45 days from date of payment.',
        'To claim (or for CAV) go to Registrar Window 7 at Cainta Main Campus (Mon–Sat, 8am–4pm) and bring originals.'
      ]
    },
    {
      id: 'ojt',
      title: 'On-The-Job Training (OJT / SIP)',
      requirements: [
        'Complete SIP Pre-Registration Form (college-specific Google Form)',
        'Parent/guardian signature and photocopy of valid ID where required',
        'Latest prospectus / summary of grades or proof of payment',
        'SIP processing fee (₱650)',
        'No outstanding balance (if applicable)'
      ],
      procedure: [
        'Complete SIP Pre-Registration form via the provided Google Form.',
        'CDJP will email schedule for evaluation (2–3 working days after registration).',
        'Attend scheduled evaluation and present prospectus and latest SOG or proof of payment.',
        'Submit photocopy of evaluated prospectus to Dean/Academic Head for pre-approval.',
        'Once pre-approved, attend orientation scheduled by CDJP.',
        'Settle SIP processing fee at authorized payment centers (add code "SIP" to student number when paying).',
        'Portal Group will encode SIP subjects during enrollment period; then get TCS and pay enrollment fees.'
      ]
    },
    {
      id: 'form-137',
      title: 'Form 137 (Permanent Record)',
      requirements: [
        'Filled REQUEST Google Form (link provided via confirmation email)',
        'Payment at authorized payment centers',
        'Payment reference: student name and student ID with "RO" suffix',
        'Proof of payment attached to Google Form or emailed',
        'Original documents when claiming or for CAV'
      ],
      procedure: [
        'Fill out the REQUEST Google Form.',
        'Registrar sends confirmation email with instructions and fees.',
        'Settle document fees and submit proof of payment.',
        'Processing: within 30–45 days from date of payment.',
        'To claim or for CAV, go to Registrar Window 7 (Mon–Sat, 8am–4pm) with originals.'
      ]
    },
    {
      id: 'pl-scholarship',
      title: "President's Lister Scholarship",
      requirements: [
        'ICCT Form',
        'Completed Application Form',
        'Official Registration Form (ORF)',
        'Copy of grades (lowest grade must be 1.75)',
        'Proof of payment for Good Moral (printed)'
      ],
      procedure: [
        'Compile all requirements, fill ICCT Form and Application Form.',
        'Get Course Head signature on application form.',
        'Submit signed application to Guidance Office for processing and verification.'
      ]
    },
    {
      id: 'prospectus',
      title: 'Prospectus',
      requirements: [
        'PSA Birth Certificate',
        'Form 137 (SHS) / Permanent records as applicable',
        'School ID',
        'Summary of Grades (SOG)'
      ],
      procedure: [
        'Visit Registrar Window 1 or 3 at Cainta Main Campus or Admissions Counter of Satellite Campuses (Tue/Thu/Sat).',
        'Present proofs that required admission documents have been submitted.',
        'Receive prospectus or instructions to obtain prospectus PDF.'
      ]
    },
    {
      id: 'enrollment',
      title: 'Enrollment',
      requirements: [
        'Proof of payment for application fee (college freshmen: ₱220)',
        'SHS report card / JHS report card (originals as applicable)',
        'SHS Permanent Record (Form 137A/SF10) or ORF where applicable',
        'Certificate of Good Moral Character (original)',
        'Photocopies of PSA Birth Certificate',
        'Passport-sized photos (4 pcs, 2x2, white background)'
      ],
      procedure: [
        'Step 1: Apply online via ICCT Online Application Portal and receive Application Number.',
        'Step 2: Pay the application fee using your Application Number.',
        'Step 3: Submit requirements to Admissions Office (Mon–Sat, 7:00 AM–7:00 PM).',
        'Step 4: Receive Tentative Class Schedule (TCS) and pay downpayment or full payment as instructed.',
        'Step 5: Activate your Student Portal and update password/security questions.',
        'Step 6: Generate and download your Official Registration Form (ORF).',
        'Step 7: Attend New Student Orientation.',
        'Step 8: Get your Student ID from the Library/Admissions Office.'
      ]
    },
    {
      id: 'course-shifting',
      title: 'Course Shifting',
      requirements: [
        'Proof of payment (Course Shifting Fee ₱50)',
        'Formal letter signed by parent/guardian',
        'Photocopy of parent/guardian ID',
        'Prospectus or student evaluation'
      ],
      procedure: [
        'Applications open after Midterm and close after Final Exam of the current academic period.',
        '48 hours after applying online, visit the Guidance Office with signed letter and proof of payment.',
        'Undergo evaluation for the new prospectus and follow advised subject priorities.',
        'Ensure the new course is reflected in the Student Portal before enlisting/enrolling subjects.'
      ]
    },
    {
      id: 'good-moral',
      title: 'Certificate of Good Moral',
      requirements: [
        'Filled REQUEST Google Form (link provided via confirmation email)',
        'Payment at authorized payment centers',
        'Payment reference: student name and student ID with "RO" suffix',
        'Proof of payment attached to Google Form or emailed',
        'Original documents when claiming or for CAV'
      ],
      procedure: [
        'Fill out the REQUEST Google Form.',
        'Registrar will send confirmation email with instructions and fees.',
        'Settle fees, submit proof of payment, and wait for processing (30–45 days).',
        'To claim, go to Registrar Window 7 (Mon–Sat, 8am–4pm) with originals where required.'
      ]
    },
    {
      id: 'grades-verification',
      title: 'Grades Verification',
      requirements: [
        'Written request for verification of the grade(s)',
        'Supporting records (registration form, advising slip, attendance, quiz/exam scores, etc.)',
        'Official Final Grading Sheet (FGS) from instructor if available'
      ],
      procedure: [
        'Begin verification after the academic period ends and instructors have submitted grades.',
        'Submit written request to appropriate office (Registrar, Academic Dean, or Campus Secretary).',
        'Present evidence/documents to support the claim.',
        'Registrar/faculty will verify against the Official Final Grading Sheet and re-evaluate if necessary.',
        'Once validated, the corrected grade is encoded and released; student will be notified.'
      ]
    },
    {
      id: 'subject-retaking',
      title: 'Subject Retaking / Adding',
      requirements: [
        'Prospectus',
        'Official Registration Form (ORF) if already enrolled',
        'Proof of payment for subject-adding (₱50 per subject) if ORF generated'
      ],
      procedure: [
        'Subject adding/enlistment is done during the enrollment/enlistment period.',
        'If not yet officially enrolled (no ORF), subject-adding fee may not be required; use Student Portal or Walk-In Enrollment.',
        'If ORF generated, pay the subject-adding fee and present proof of payment for processing.',
        'Check your Student Portal after approval for updated assessment and subject encoding.'
      ]
    },
    {
      id: 'graduation-form',
      title: 'Graduation Form & Clearance',
      requirements: [
        '2 sets: Original graduation form (Pages 1 & 2) with official receipt, and a photocopy set',
        'Original accomplished clearance and photocopy of receipt',
        'Set A requirements (PSA birth cert, Form 137, etc.) as instructed'
      ],
      procedure: [
        'Obtain and fill official Gradform (Pages 1 & 2) from your department or registrar.',
        'Pay the graduation fee (Early Bird ₱1,800 when applicable) and keep official receipt.',
        'Accomplish clearance obtaining required signatures from departments.',
        'Prepare two sets (original + photocopy) and submit to the designated office for processing.'
      ]
    },
    {
      id: 'diploma',
      title: 'Diploma',
      requirements: [
        'Filled REQUEST Google Form (link provided via confirmation email)',
        'Payment at authorized payment centers',
        'Payment reference: student name and student ID with "RO" suffix',
        'Proof of payment attached to Google Form or emailed',
        'Original documents when claiming or for CAV'
      ],
      procedure: [
        'Fill out the REQUEST Google Form and follow confirmation email instructions.',
        'Settle fees and submit proof of payment.',
        'Processing period: within 30–45 days from date of payment.',
        'To claim, go to Registrar Window 7 with originals if required.'
      ]
    }
  ];

  const STORAGE_KEY = 'requirements-checked-v1';
  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [activeDoc, setActiveDoc] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {}
  }, [checkedMap]);

  function toggleCheck(docId, reqIndex) {
    const key = `${docId}:${reqIndex}`;
    setCheckedMap(prev => ({ ...prev, [key]: !prev[key] }));
  }

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs;
    return docs.filter(d => 
      d.title.toLowerCase().includes(q) ||
      d.requirements.join(' ').toLowerCase().includes(q) ||
      d.procedure.join(' ').toLowerCase().includes(q)
    );
  }, [docs, query]);

  function scrollToDocuments() {
    docsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen bg-white relative">
      {/* Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.08) 0.8px, transparent 0.8px),
            linear-gradient(to bottom, rgba(0,0,0,0.08) 0.8px, transparent 0.8px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Hero Section */}
      <div className="relative bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/home" className="inline-block mb-8 text-white/80 hover:text-white transition">
            ← Back to Home
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Requirements Guide</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Your smart guide for managing academic and school requirements with ease.
          </p>
          <button
            onClick={scrollToDocuments}
            className="mt-8 px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition shadow-lg"
          >
            Browse Documents ↓
          </button>
        </div>
      </div>

      {/* Documents Section */}
      <div ref={docsRef} className="relative py-16">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Documents</h2>
              <p className="text-gray-500 text-sm">Click a card to view requirements & procedure</p>
            </div>
            <input
              type="text"
              placeholder="Search documents..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
            />
          </div>

          {/* Document Cards Grid */}
          {filteredDocs.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No documents found for "{query}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredDocs.map(doc => (
                <div
                  key={doc.id}
                  onClick={() => setActiveDoc(doc)}
                  className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:shadow-lg hover:border-blue-300 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{doc.title}</h3>
                      <p className="text-sm text-gray-500">{doc.procedure.length} steps</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {doc.requirements.length} reqs
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {activeDoc && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setActiveDoc(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{activeDoc.title}</h3>
                <p className="text-sm text-gray-500">{activeDoc.requirements.length} requirements • {activeDoc.procedure.length} steps</p>
              </div>
              <button
                onClick={() => setActiveDoc(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              {/* Requirements Section */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
                <ul className="space-y-2">
                  {activeDoc.requirements.map((req, idx) => {
                    const key = `${activeDoc.id}:${idx}`;
                    const checked = !!checkedMap[key];
                    return (
                      <li key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <span className={checked ? "line-through text-gray-400" : "text-gray-700"}>
                          {req}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCheck(activeDoc.id, idx);
                          }}
                          className={`px-3 py-1 rounded-full text-sm ${
                            checked 
                              ? "bg-green-500 text-white" 
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          {checked ? "✓ Completed" : "Mark Complete"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-xs text-gray-400 mt-2">✓ Checks are saved automatically</p>
              </div>

              {/* Procedure Section */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Procedure</h4>
                <ol className="space-y-2 list-decimal list-inside">
                  {activeDoc.procedure.map((step, i) => (
                    <li key={i} className="text-gray-700">{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Requirements;