// Email service for sending reports and notifications
export interface EmailReport {
  userEmail: string;
  userName: string;
  sessionData: {
    date: Date;
    mood: string;
    activities: string[];
    duration: number;
    insights: string[];
  };
  weeklyProgress?: {
    moodTrends: string[];
    completedActivities: number;
    streakDays: number;
  };
}

export const sendSessionReport = async (report: EmailReport): Promise<boolean> => {
  try {
    // In a real application, this would integrate with an email service like SendGrid, Mailgun, etc.
    console.log('Sending session report to:', report.userEmail);
    
    const emailContent = generateEmailContent(report);
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Email sent successfully:', emailContent);
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};

const generateEmailContent = (report: EmailReport): string => {
  const { userEmail, userName, sessionData, weeklyProgress } = report;
  
  return `
    Subject: Your Cerebro Wellness Session Report - ${sessionData.date.toDateString()}
    
    Dear ${userName},
    
    Here's your personalized wellness session report from Cerebro:
    
    📅 Session Date: ${sessionData.date.toDateString()}
    😊 Mood: ${sessionData.mood}
    ⏱️ Session Duration: ${sessionData.duration} minutes
    
    🎯 Activities Completed:
    ${sessionData.activities.map(activity => `• ${activity}`).join('\n')}
    
    💡 Key Insights:
    ${sessionData.insights.map(insight => `• ${insight}`).join('\n')}
    
    ${weeklyProgress ? `
    📊 Weekly Progress Summary:
    • Mood Trends: ${weeklyProgress.moodTrends.join(', ')}
    • Activities Completed: ${weeklyProgress.completedActivities}
    • Current Streak: ${weeklyProgress.streakDays} days
    ` : ''}
    
    🌟 Keep up the great work on your mental wellness journey!
    
    Remember: If you need immediate support, our crisis helplines are available 24/7.
    
    Best regards,
    The Cerebro Team
    
    ---
    This is an automated report. Please do not reply to this email.
    For support, visit our platform or contact our helplines.
  `;
};

export const sendWelcomeEmail = async (userEmail: string, userName: string): Promise<boolean> => {
  try {
    console.log('Sending welcome email to:', userEmail);
    
    const welcomeContent = `
      Subject: Welcome to Cerebro - Your Mental Wellness Journey Begins!
      
      Dear ${userName},
      
      Welcome to Cerebro! We're excited to support you on your mental wellness journey.
      
      🎯 What you can expect:
      • Personalized mood tracking and analysis
      • AI-powered wellness recommendations
      • Interactive tools for breathing, meditation, and journaling
      • Access to professional mental health resources
      • Crisis support available 24/7
      
      🔒 Your Privacy Matters:
      Your mental health data is completely confidential and secure. We use industry-standard encryption to protect your information.
      
      📧 Session Reports:
      After each wellness session, you'll receive a personalized report with insights and progress tracking.
      
      🆘 Need Help?
      If you ever need immediate support, our crisis helplines are available 24/7 in multiple Indian languages.
      
      Ready to begin? Log in to your account and start your first mood check-in!
      
      Best regards,
      The Cerebro Team
    `;
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Welcome email sent:', welcomeContent);
    return true;
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    return false;
  }
};