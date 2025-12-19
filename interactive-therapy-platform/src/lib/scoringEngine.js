import { dbRequest } from './db';

/**
 * Universal Scoring Engine - Clinically Aligned (ABA/SLP/OT)
 * 
 * Philosophy: "Participation-first, Bonus-based, Never subtractive, Never comparative"
 * 
 * 1. Participation Points (ALWAYS GIVEN): +10
 *    - Awarded just for completing the task (effort).
 * 
 * 2. Accuracy Bonus (Gentle, Capped): +0 to +10
 *    - Ratio of Correct / Attempts.
 * 
 * 3. Independence Bonus (Prompt Fading): +0 to +5
 *    - 0 Prompts: +5
 *    - 1-2 Prompts: +3
 *    - 3+ Prompts: +1
 * 
 * 4. Fluency/Time Bonus (Optional): +3
 *    - ONLY if therapist enabled a timer AND task completed within time.
 *    - Never subtracts. 
 */

export const calculateScore = (result) => {
    // 1. Participation Points (ALWAYS GIVEN)
    if (!result.completed) return 0;

    let score = 10;

    // 2. Accuracy Bonus (up to 10)
    const attempts = result.attempts || 1;
    const correct = result.correctAttempts || 1; // Assume 1 correct if completed without detailed stats
    const accuracyRatio = Math.min(correct / attempts, 1);

    score += Math.round(accuracyRatio * 10);

    // 3. Independence Bonus (Prompt Fading)
    const prompts = result.promptsUsed || 0;
    let independenceBonus = 0;

    if (prompts === 0) {
        independenceBonus = 5;
    } else if (prompts <= 2) {
        independenceBonus = 3;
    } else {
        independenceBonus = 1; // Still gives a bonus for doing it, even with help!
    }
    score += independenceBonus;

    // 4. Fluency Bonus (Optional - Only if Timer Exists)
    // "Only give a bonus if therapist enabled timer."
    let fluencyBonus = 0;

    // Check if task had a timeLimit (passed via result.timeLimit usually, or we infer from context if passed)
    // Note: The caller needs to pass `timeLimit` in `result` object for this to work perfectly.
    // If completedWithinTime is explicitly flagged:
    if (result.completedWithinTime) {
        fluencyBonus = 3;
    } else if (result.timeLimit && result.timeTaken <= result.timeLimit) {
        // Fallback calculation if logic handled here
        fluencyBonus = 3;
    }

    score += fluencyBonus;

    return Math.round(score);
};

export const processGameResult = async (result) => {
    // 1. Calculate Score
    const finalScore = calculateScore(result);

    // 2. Prepare Log Entry
    const logEntry = {
        clientId: result.clientId,
        taskTitle: result.taskTitle,
        taskType: result.taskType || 'generic',
        timestamp: new Date().toISOString(),

        // ABC Data (Inferred)
        antecedent: "Task Presentation",
        behavior: result.completed ? "Task Completion" : "Incomplete",
        consequence: `Score: ${finalScore}`,

        // Detailed Stats
        details: {
            score: finalScore,
            attempts: result.attempts,
            correct: result.correctAttempts,
            timeTaken: result.timeTaken,
            promptsUsed: result.promptsUsed,
            timeLimit: result.timeLimit
        }
    };

    // 3. Save to DB
    try {
        await dbRequest.addLog(logEntry);
        console.log(`[Scoring] Processed result: ${finalScore} pts`, logEntry);
    } catch (error) {
        console.error("[Scoring] Failed to save log:", error);
    }

    // 4. Return score for UI display
    return finalScore;
};
