import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';

function ReportView() {
    const { reportId } = useParams();

    return (
        <>
            <Header />
            <div className="container guardian-container">
                <div className="report-view-header">
                    <Link to="/guardian" className="back-link">← Back to Dashboard</Link>
                    <h1 className="report-view-title">Report Detail</h1>
                </div>

                <div className="report-paper">
                    <h2 className="paper-title">Report ID: {reportId.toUpperCase()}</h2>
                    <p className="paper-date">Date: {new Date().toLocaleDateString()}</p>
                    <hr className="paper-divider" />
                    <div className="paper-content">
                        <p>This is a placeholder for the detailed child report.</p>
                        <p>In a full implementation, this would contain summarized stats, therapist notes, and progress charts.</p>
                        <br />
                        <p><strong>Observation Summary:</strong></p>
                        <p>Consistent engagement with "Sorting Shapes". Mood has been generally positive.</p>
                    </div>
                </div>
            </div>
            <style>{`
        .report-view-header {
          margin-top: 1rem;
          margin-bottom: 2rem;
        }
        .report-view-title {
          font-size: 2rem;
          color: var(--color-peacock-blue);
          margin-top: 0.5rem;
        }
        .report-paper {
          background: #fff;
          padding: 3rem;
          border-radius: 4px; /* Slightly sharper like paper */
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          max-width: 800px;
          margin: 0 auto;
          min-height: 500px;
          border: 1px solid #e1e4e8;
        }
        .paper-title {
          font-size: 1.5rem;
          color: var(--color-text-main);
        }
        .paper-date {
          color: var(--color-text-muted);
          margin-bottom: 1rem;
        }
        .paper-divider {
          border: 0;
          border-top: 1px solid #eee;
          margin: 1.5rem 0;
        }
        .paper-content {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--color-text-main);
        }
      `}</style>
        </>
    );
}

export default ReportView;
