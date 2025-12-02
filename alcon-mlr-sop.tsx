import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle, AlertCircle, FileText, Search, RefreshCw, Send } from 'lucide-react';

const SOPGuide = () => {
  const [expandedSection, setExpandedSection] = useState('overview');

  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      icon: <FileText className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            The Alcon MLR Pre-Screening Agent is an AI-powered tool designed to help you create compliant marketing content before formal MLR (Medical, Legal, Regulatory) review. It analyzes your content against FDA, FTC, Medical, and Regulatory standards, providing real-time feedback to improve compliance.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-900">
              <strong>Key Benefit:</strong> Catch compliance issues early, reduce revision cycles, and speed up the approval process.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'access',
      title: 'Step 1: Accessing the System',
      icon: <CheckCircle className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">How to Log In:</h4>
          <ol className="space-y-3 ml-4">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
              <span className="text-gray-700">Navigate to the Alcon SSO login page</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
              <span className="text-gray-700">Enter your Alcon work email (e.g., yourname@alcon.com)</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
              <span className="text-gray-700">Enter your SSO password</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
              <span className="text-gray-700">Click "Sign in with SSO"</span>
            </li>
          </ol>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded mt-4">
            <p className="text-sm text-yellow-900">
              <strong>Note:</strong> This system uses enterprise SSO, which allows usage tracking for learning analytics and continuous improvement.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'submit',
      title: 'Step 2: Submitting Content for Review',
      icon: <Send className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Submitting Your Content:</h4>
          <ol className="space-y-3 ml-4">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
              <div className="text-gray-700">
                <strong>Select your product</strong> from the dropdown menu at the top right (you can type to search or scroll through the options)
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
              <div className="text-gray-700">
                <strong>Add your content</strong> using one of these methods:
                <ul className="mt-2 ml-6 space-y-1 list-disc">
                  <li>Type or paste directly into the text box</li>
                  <li>Drag and drop a file into the text box</li>
                  <li>Click "Upload file" to browse and select a document</li>
                  <li>If you upload the wrong file, click "Clear file" to remove it and upload the correct one</li>
                </ul>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
              <span className="text-gray-700">Review the character count (max 5,000 characters)</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
              <span className="text-gray-700">Click the blue "Analyze Content" button</span>
            </li>
          </ol>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <h5 className="font-semibold text-blue-900 mb-2">Tips for Best Results:</h5>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Keep claims anchored to approved indications</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Avoid superiority language unless substantiated</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Pair benefits with material risk info and context</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Include clear disclaimers and references where needed</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'results',
      title: 'Step 3: Understanding Your Results',
      icon: <Search className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Reading the Results Dashboard:</h4>
          
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h5 className="font-semibold text-gray-800 mb-2">Overall Compliance Score</h5>
              <p className="text-gray-700 text-sm mb-2">A numerical score (0-100) indicating overall compliance level:</p>
              <ul className="space-y-1 text-sm ml-4">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  <span><strong>85-100:</strong> Low Risk - Content is compliant</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span><strong>70-84:</strong> Needs Review - Minor issues to address</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span><strong>&lt;70:</strong> High Risk - Critical issues require attention</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h5 className="font-semibold text-gray-800 mb-2">Breakdown by Standards</h5>
              <p className="text-gray-700 text-sm mb-2">Shows compliance percentage for each regulatory area:</p>
              <ul className="space-y-1 text-sm ml-4">
                <li><strong>FDA Compliance:</strong> Adherence to FDA regulations for medical device marketing</li>
                <li><strong>FTC Compliance:</strong> Fair advertising practices and truthful claims</li>
                <li><strong>Medical Review:</strong> Scientific accuracy and appropriate medical terminology</li>
                <li><strong>Legal Review:</strong> Legal considerations and requirements for marketing claims</li>
                <li><strong>Regulatory Review:</strong> General regulatory standards and requirements</li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h5 className="font-semibold text-gray-800 mb-2">Detailed Analysis</h5>
              <p className="text-gray-700 text-sm mb-2">Identifies specific issues with your content, including:</p>
              <ul className="space-y-1 text-sm ml-4">
                <li><strong>Flagged phrases:</strong> Highlighted in quotation marks</li>
                <li><strong>Issue type:</strong> Description of the compliance problem</li>
                <li><strong>Citations:</strong> Specific regulations or guidelines violated</li>
              </ul>
            </div>

            <div className="border-l-4 border-indigo-500 pl-4">
              <h5 className="font-semibold text-gray-800 mb-2">Chat Bot Recommendations</h5>
              <p className="text-gray-700 text-sm">An interactive AI assistant that can:</p>
              <ul className="space-y-1 text-sm ml-4 mt-2">
                <li>Explain why specific content was flagged</li>
                <li>Suggest compliant alternative wording</li>
                <li>Estimate how changes would affect your score</li>
                <li>Answer questions about regulatory requirements</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'revise',
      title: 'Step 4: Revising and Reanalyzing',
      icon: <RefreshCw className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Iterative Improvement Process:</h4>
          <ol className="space-y-3 ml-4">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
              <div className="text-gray-700">
                <strong>Review the flagged issues</strong> in the Detailed Analysis section
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
              <div className="text-gray-700">
                <strong>Use the Chat Bot</strong> to understand issues and get suggestions for compliant alternatives
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
              <div className="text-gray-700">
                <strong>Edit your content</strong> in the "Submitted Content" text box at the top of the Results page
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
              <div className="text-gray-700">
                <strong>Click "Reanalyze Content"</strong> to get updated compliance scores
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">5</span>
              <div className="text-gray-700">
                <strong>Repeat this process</strong> until your content reaches an acceptable compliance level (ideally 85+)
              </div>
            </li>
          </ol>

          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded mt-4">
            <p className="text-sm text-green-900">
              <strong>Pro Tip:</strong> Focus on addressing "High Risk" issues first for the biggest improvement in your overall score.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'submit-mlr',
      title: 'Step 5: Final Submission',
      icon: <CheckCircle className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">When You're Ready:</h4>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 mb-3">
              Once you've achieved a satisfactory compliance score (recommended: 85 or higher), you're ready to submit your content for formal MLR approval.
            </p>
            <ol className="space-y-2 ml-4 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="font-semibold">1.</span>
                <span>Click "Export Results as PDF" to save your pre-screening report</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">2.</span>
                <span>Submit your content and the PDF report through your standard MLR approval workflow</span>
              </li>
            </ol>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <p className="text-sm text-yellow-900">
              <strong>Important:</strong> The Pre-Screening Agent does not replace formal MLR approval. It's a tool to help you prepare better content before submission, reducing revision cycles and approval time.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
            <h5 className="font-semibold text-gray-800 mb-2">What Happens Next?</h5>
            <p className="text-sm text-gray-700">
              Your content will go through the standard MLR review process. The pre-screening helps catch most compliance issues early, but the MLR team may still request additional changes based on their expert review.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'faq',
      title: 'FAQs & Troubleshooting',
      icon: <AlertCircle className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">What file types can I upload?</h5>
              <p className="text-sm text-gray-700">The system accepts most common document formats including .doc, .docx, .pdf, .txt, and image files (.jpeg, .jpg, .png).</p>
            </div>
            
            <div className="border-b border-gray-200 pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">Why is there a 5,000 character limit?</h5>
              <p className="text-sm text-gray-700">This ensures optimal analysis speed and accuracy. For longer content, break it into logical sections and analyze separately.</p>
            </div>
            
            <div className="border-b border-gray-200 pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">Can I save my progress?</h5>
              <p className="text-sm text-gray-700">Click "Export Results as PDF" to save your analysis. You can then edit your content in your preferred tool and re-upload for analysis.</p>
            </div>
            
            <div className="border-b border-gray-200 pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">How accurate is the Pre-Screening Agent?</h5>
              <p className="text-sm text-gray-700">The tool uses AI trained on regulatory guidelines and is continuously improved. However, it's designed to assist, not replace, human MLR review.</p>
            </div>
            
            <div className="border-b border-gray-200 pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">What if I disagree with a flagged issue?</h5>
              <p className="text-sm text-gray-700">Use the Chat Bot to understand the reasoning behind the flag. You can still submit content with flags to MLR, but be prepared to discuss them with the MLR review team. A feedback/report issues button will be available soon for additional support.</p>
            </div>
            
            <div className="pb-3">
              <h5 className="font-semibold text-gray-800 mb-1">Who do I contact for technical support?</h5>
              <p className="text-sm text-gray-700">Contact Alcon's IT team or the team responsible for maintaining the MLR Pre-Screening Agent for technical issues with the platform. A feedback/report issues button will be added in the near future to make this easier.</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">MLR Pre-Screening Agent</h1>
              <p className="text-gray-600">User Guide for Marketing Teams</p>
            </div>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
            <p className="text-sm text-gray-700">
              This guide will walk you through using the Alcon MLR Pre-Screening Agent to create compliant marketing content efficiently. Follow each step in order for best results.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-blue-600">
                    {section.icon}
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
                </div>
                <div className="text-gray-400">
                  {expandedSection === section.id ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </div>
              </button>
              {expandedSection === section.id && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <div className="pt-4">
                    {section.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Quick Reference Workflow</h3>
          <div className="flex items-center justify-between text-sm">
            <div className="flex flex-col items-center flex-1">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">1</div>
              <span className="text-center text-gray-700">Login</span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">2</div>
              <span className="text-center text-gray-700">Submit Content</span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">3</div>
              <span className="text-center text-gray-700">Review Results</span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">4</div>
              <span className="text-center text-gray-700">Revise & Reanalyze</span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="flex flex-col items-center flex-1">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-2">5</div>
              <span className="text-center text-gray-700">Submit to MLR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOPGuide;