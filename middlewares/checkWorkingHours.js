function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5; // lundi à vendredi
  const isWorkingHour = hour >= 9 && hour < 17; // 9h à 17h

  if (isWeekday && isWorkingHour) {
    next(); // on continue vers la route demandée
  } else {
    res.render("closed");
  }
}

module.exports = checkWorkingHours;