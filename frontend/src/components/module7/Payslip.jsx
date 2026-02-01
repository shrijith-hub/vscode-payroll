import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

function Payslip({ salaryData, payrollStatus, employee, month, year, payrun }) {
  const downloadPayslipPDF = async () => {
    try {
      const element = document.getElementById("payslip-content");
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const filename = `Payslip_${employee?.name || "Employee"}_${month}_${year}.pdf`;
      pdf.save(filename);
    } catch (error) {
      console.error("Error downloading payslip:", error);
      alert("Failed to download payslip");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {salaryData && payrollStatus === "LOCKED" ? (
        <>
          {/* Payslip Content for PDF */}
          <div id="payslip-content" className="bg-white p-8 rounded-lg shadow-lg mb-6 border border-gray-300">
            {/* Header */}
            <div className="border-b-2 border-gray-300 pb-4 mb-6 text-center">
              <h1 className="text-2xl font-bold text-blue-600">PAYSLIP</h1>
              <p className="text-gray-600 text-sm">Salary Certificate for {month} {year}</p>
            </div>

            {/* Employee Details */}
            <div className="grid grid-cols-2 gap-4 mb-6 border-b pb-4">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Employee Name</p>
                <p className="text-lg font-bold">{employee?.name || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold">Employee ID</p>
                <p className="text-lg font-bold">{employee?.employeeId || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold">Designation</p>
                <p className="text-lg font-bold">{employee?.designation || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold">Salary Month</p>
                <p className="text-lg font-bold">{month} {year}</p>
              </div>
            </div>

            {/* Earnings Section */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-green-700 mb-3">EARNINGS</h2>
              <div className="space-y-2 bg-green-50 p-4 rounded">
                <div className="flex justify-between">
                  <span>Basic Salary</span>
                  <span className="font-semibold">₹{(salaryData.basicSalary || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>HRA (House Rent Allowance)</span>
                  <span className="font-semibold">₹{(salaryData.hra || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Allowances</span>
                  <span className="font-semibold">₹{(salaryData.allowances || 0).toLocaleString()}</span>
                </div>
                <div className="border-t border-green-200 pt-2 flex justify-between font-bold text-green-700">
                  <span>Gross Earnings</span>
                  <span>₹{(salaryData.gross || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Deductions Section */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-red-700 mb-3">DEDUCTIONS</h2>
              <div className="space-y-2 bg-red-50 p-4 rounded">
                <div className="flex justify-between">
                  <span>PF (Provident Fund)</span>
                  <span className="font-semibold">₹{(salaryData.pf || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>ESI (Employee State Insurance)</span>
                  <span className="font-semibold">₹{(salaryData.esi || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Income Tax</span>
                  <span className="font-semibold">₹{(salaryData.tax || 0).toLocaleString()}</span>
                </div>
                {salaryData.lopDeduction && (
                  <div className="flex justify-between text-orange-700">
                    <span>Loss of Pay (LOP)</span>
                    <span className="font-semibold">₹{(salaryData.lopDeduction || 0).toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-red-200 pt-2 flex justify-between font-bold text-red-700">
                  <span>Total Deductions</span>
                  <span>₹{(salaryData.deductions || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Net Salary Section */}
            <div className="bg-blue-100 p-4 rounded-lg border-2 border-blue-600 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-blue-900">NET SALARY PAYABLE</span>
                <span className="text-3xl font-bold text-blue-600">₹{(salaryData.net || 0).toLocaleString()}</span>
              </div>
            </div>

            {/* Bank Details Section */}
            {salaryData.bankDetails && (
              <div className="mb-6 border-t pt-4">
                <h3 className="font-bold mb-3 text-gray-800">Bank Transfer Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-3 rounded">
                  <div>
                    <p className="text-gray-600 text-xs font-semibold">Account Holder</p>
                    <p className="font-semibold">{salaryData.bankDetails.accountHolder || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs font-semibold">Account Number</p>
                    <p className="font-semibold">****{salaryData.bankDetails.accountNumber?.slice(-4) || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs font-semibold">Bank Name</p>
                    <p className="font-semibold">{salaryData.bankDetails.bankName || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs font-semibold">IFSC Code</p>
                    <p className="font-semibold">{salaryData.bankDetails.ifscCode || "N/A"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="border-t-2 border-gray-300 pt-4 mt-6 text-center text-xs text-gray-600">
              <p>This is a computer generated payslip. No signature required.</p>
              <p className="mt-1">Generated on: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Download Button */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={downloadPayslipPDF}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition flex items-center gap-2 font-semibold"
            >
              📥 Download Payslip (PDF)
            </button>
            <button
              onClick={() => window.print()}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition flex items-center gap-2 font-semibold"
            >
              🖨️ Print Payslip
            </button>
          </div>
        </>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg text-center">
          <p className="text-gray-700 mb-2">📋 Payslip not available</p>
          <p className="text-sm text-gray-600">Payslips are generated after the payrun is locked.</p>
        </div>
      )}
    </div>
  );
}

export default Payslip;
