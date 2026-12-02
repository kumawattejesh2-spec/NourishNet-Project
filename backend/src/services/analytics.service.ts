import { dbStore } from "../config/store";
import { feedbackAnalysisService } from "./feedbackAnalysis.service";
import { wasteAnalysisService } from "./wasteAnalysis.service";
import { weatherIntelligenceService } from "./weatherIntelligence.service";

export const analyticsService = {
  async getMessAnalytics(messId: string) {
    const today = new Date().toISOString().split("T")[0];
    const [fbAnalytics, wasteAnalytics, weather] = await Promise.all([
      feedbackAnalysisService.getAnalytics(messId),
      wasteAnalysisService.getAnalytics(messId),
      weatherIntelligenceService.getWeatherInsights(messId)
    ]);

    const inventory = dbStore.get("inventory").filter(i => i.messId === messId);
    const meals = dbStore.get("meals").filter(m => m.messId === messId);
    const recommendations = dbStore.get("recommendations").filter(r => r.messId === messId);
    const totalDemoStudents = dbStore.get("users").filter(u => u.messId === messId && u.role === "student").length;

    const todayMeals = meals.filter(m => m.serviceDate === today && m.status === "published");
    const lowStockItems = inventory.filter(i => i.quantity <= i.reorderLevel);
    const pendingDecisions = recommendations.filter(r => r.status === "pending");

    const mostLikedDish = fbAnalytics.dishRatings[0] || null;
    const mostDislikedDish =
      fbAnalytics.dishRatings.length > 0
        ? [...fbAnalytics.dishRatings].sort((a, b) => a.averageRating - b.averageRating)[0]
        : null;

    return {
      overview: {
        totalDemoStudents,
        totalFeedback: fbAnalytics.totalFeedback,
        liveFeedbackCount: fbAnalytics.liveCount,
        demoFeedbackCount: fbAnalytics.demoCount,
        averageSatisfaction: fbAnalytics.averageRating,
        positivePercentage: fbAnalytics.positivePercentage,
        negativePercentage: fbAnalytics.negativePercentage,
        mostLikedDish,
        mostDislikedDish,
        totalPreparedKg: wasteAnalytics.totals.preparedKg,
        totalConsumedKg: wasteAnalytics.totals.consumedKg,
        totalRemainingKg: wasteAnalytics.totals.remainingKg,
        totalWastedKg: wasteAnalytics.totals.discardedKg,
        estimatedWastePct: wasteAnalytics.totals.estimatedWastePct,
        activeLowStockItems: lowStockItems.length,
        todayMealsCount: todayMeals.length,
        publishedMealsCount: meals.filter(m => m.status === "published").length,
        pendingMenuDecisions: pendingDecisions.length
      },
      todayMeals,
      lowStockItems,
      pendingDecisions: pendingDecisions.slice(0, 5),
      feedbackTrends: fbAnalytics.trends.map(t => ({
        day: new Date(`${t.date}T12:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric" }),
        date: t.date,
        rating: t.averageRating,
        responses: t.count
      })),
      wasteTrends: wasteAnalytics.dailyTrends.map(w => ({
        day: w.label,
        date: w.date,
        wastedKg: w.discardedKg,
        remainingKg: w.remainingKg,
        preparedKg: w.preparedKg,
        wastePct: w.wastePct
      })),
      dishRatings: fbAnalytics.dishRatings,
      mealRatings: fbAnalytics.mealRatings,
      dishWastage: wasteAnalytics.dishWise,
      mealWastage: wasteAnalytics.mealWise,
      weatherSummary: {
        available: weather.available,
        current: weather.forecast?.current || null,
        headline: weather.headline,
        heatAlertsCount: weather.heatAlerts.length,
        rainAlertsCount: weather.rainAlerts.length
      }
    };
  }
};
