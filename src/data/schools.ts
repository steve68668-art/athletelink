// Sample school database for the AthleteLink MVP (demo data — verify before production use).
import type { School } from "@/lib/types";

export const SCHOOLS: School[] = [
  {
    "id": 1,
    "slug": "stanford-university",
    "name": "Stanford University",
    "division": "D1",
    "state": "CA",
    "city": "Stanford",
    "acceptanceRate": 4,
    "tuitionIntl": 62000,
    "avgGpa": 3.96,
    "avgSat": 1540,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 2,
    "slug": "duke-university",
    "name": "Duke University",
    "division": "D1",
    "state": "NC",
    "city": "Durham",
    "acceptanceRate": 6,
    "tuitionIntl": 66000,
    "avgGpa": 3.94,
    "avgSat": 1530,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 3,
    "slug": "northwestern-university",
    "name": "Northwestern University",
    "division": "D1",
    "state": "IL",
    "city": "Evanston",
    "acceptanceRate": 7,
    "tuitionIntl": 65000,
    "avgGpa": 3.92,
    "avgSat": 1520,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 4,
    "slug": "vanderbilt-university",
    "name": "Vanderbilt University",
    "division": "D1",
    "state": "TN",
    "city": "Nashville",
    "acceptanceRate": 6,
    "tuitionIntl": 63000,
    "avgGpa": 3.91,
    "avgSat": 1520,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 5,
    "slug": "university-of-notre-dame",
    "name": "University of Notre Dame",
    "division": "D1",
    "state": "IN",
    "city": "Notre Dame",
    "acceptanceRate": 12,
    "tuitionIntl": 62000,
    "avgGpa": 3.9,
    "avgSat": 1500,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 6,
    "slug": "university-of-michigan",
    "name": "University of Michigan",
    "division": "D1",
    "state": "MI",
    "city": "Ann Arbor",
    "acceptanceRate": 18,
    "tuitionIntl": 58000,
    "avgGpa": 3.88,
    "avgSat": 1480,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 7,
    "slug": "ucla",
    "name": "UCLA",
    "division": "D1",
    "state": "CA",
    "city": "Los Angeles",
    "acceptanceRate": 9,
    "tuitionIntl": 46000,
    "avgGpa": 3.9,
    "avgSat": 1470,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 8,
    "slug": "uc-berkeley",
    "name": "UC Berkeley",
    "division": "D1",
    "state": "CA",
    "city": "Berkeley",
    "acceptanceRate": 11,
    "tuitionIntl": 48000,
    "avgGpa": 3.89,
    "avgSat": 1460,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 9,
    "slug": "university-of-virginia",
    "name": "University of Virginia",
    "division": "D1",
    "state": "VA",
    "city": "Charlottesville",
    "acceptanceRate": 19,
    "tuitionIntl": 56000,
    "avgGpa": 3.86,
    "avgSat": 1460,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 10,
    "slug": "university-of-north-carolina",
    "name": "University of North Carolina",
    "division": "D1",
    "state": "NC",
    "city": "Chapel Hill",
    "acceptanceRate": 17,
    "tuitionIntl": 39000,
    "avgGpa": 3.85,
    "avgSat": 1440,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 11,
    "slug": "university-of-florida",
    "name": "University of Florida",
    "division": "D1",
    "state": "FL",
    "city": "Gainesville",
    "acceptanceRate": 23,
    "tuitionIntl": 29000,
    "avgGpa": 3.8,
    "avgSat": 1390,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 12,
    "slug": "university-of-texas-at-austin",
    "name": "University of Texas at Austin",
    "division": "D1",
    "state": "TX",
    "city": "Austin",
    "acceptanceRate": 29,
    "tuitionIntl": 42000,
    "avgGpa": 3.78,
    "avgSat": 1370,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 13,
    "slug": "ohio-state-university",
    "name": "Ohio State University",
    "division": "D1",
    "state": "OH",
    "city": "Columbus",
    "acceptanceRate": 53,
    "tuitionIntl": 38000,
    "avgGpa": 3.7,
    "avgSat": 1320,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 14,
    "slug": "penn-state-university",
    "name": "Penn State University",
    "division": "D1",
    "state": "PA",
    "city": "University Park",
    "acceptanceRate": 55,
    "tuitionIntl": 40000,
    "avgGpa": 3.62,
    "avgSat": 1280,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 15,
    "slug": "university-of-washington",
    "name": "University of Washington",
    "division": "D1",
    "state": "WA",
    "city": "Seattle",
    "acceptanceRate": 48,
    "tuitionIntl": 42000,
    "avgGpa": 3.72,
    "avgSat": 1340,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 16,
    "slug": "university-of-wisconsin-madison",
    "name": "University of Wisconsin-Madison",
    "division": "D1",
    "state": "WI",
    "city": "Madison",
    "acceptanceRate": 49,
    "tuitionIntl": 41000,
    "avgGpa": 3.74,
    "avgSat": 1350,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 17,
    "slug": "purdue-university",
    "name": "Purdue University",
    "division": "D1",
    "state": "IN",
    "city": "West Lafayette",
    "acceptanceRate": 53,
    "tuitionIntl": 33000,
    "avgGpa": 3.68,
    "avgSat": 1310,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 18,
    "slug": "university-of-illinois-urbana-champaign",
    "name": "University of Illinois Urbana-Champaign",
    "division": "D1",
    "state": "IL",
    "city": "Champaign",
    "acceptanceRate": 45,
    "tuitionIntl": 38000,
    "avgGpa": 3.71,
    "avgSat": 1330,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 19,
    "slug": "university-of-georgia",
    "name": "University of Georgia",
    "division": "D1",
    "state": "GA",
    "city": "Athens",
    "acceptanceRate": 43,
    "tuitionIntl": 32000,
    "avgGpa": 3.75,
    "avgSat": 1330,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 20,
    "slug": "clemson-university",
    "name": "Clemson University",
    "division": "D1",
    "state": "SC",
    "city": "Clemson",
    "acceptanceRate": 43,
    "tuitionIntl": 40000,
    "avgGpa": 3.72,
    "avgSat": 1300,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 21,
    "slug": "university-of-tennessee",
    "name": "University of Tennessee",
    "division": "D1",
    "state": "TN",
    "city": "Knoxville",
    "acceptanceRate": 68,
    "tuitionIntl": 33000,
    "avgGpa": 3.6,
    "avgSat": 1240,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 22,
    "slug": "university-of-south-carolina",
    "name": "University of South Carolina",
    "division": "D1",
    "state": "SC",
    "city": "Columbia",
    "acceptanceRate": 64,
    "tuitionIntl": 35000,
    "avgGpa": 3.58,
    "avgSat": 1230,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 23,
    "slug": "arizona-state-university",
    "name": "Arizona State University",
    "division": "D1",
    "state": "AZ",
    "city": "Tempe",
    "acceptanceRate": 90,
    "tuitionIntl": 34000,
    "avgGpa": 3.4,
    "avgSat": 1170,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 24,
    "slug": "university-of-arizona",
    "name": "University of Arizona",
    "division": "D1",
    "state": "AZ",
    "city": "Tucson",
    "acceptanceRate": 87,
    "tuitionIntl": 39000,
    "avgGpa": 3.39,
    "avgSat": 1180,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 25,
    "slug": "university-of-oregon",
    "name": "University of Oregon",
    "division": "D1",
    "state": "OR",
    "city": "Eugene",
    "acceptanceRate": 86,
    "tuitionIntl": 42000,
    "avgGpa": 3.45,
    "avgSat": 1190,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 26,
    "slug": "oregon-state-university",
    "name": "Oregon State University",
    "division": "D1",
    "state": "OR",
    "city": "Corvallis",
    "acceptanceRate": 83,
    "tuitionIntl": 35000,
    "avgGpa": 3.42,
    "avgSat": 1160,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 27,
    "slug": "university-of-hawaii-at-manoa",
    "name": "University of Hawaii at Manoa",
    "division": "D1",
    "state": "HI",
    "city": "Honolulu",
    "acceptanceRate": 70,
    "tuitionIntl": 35000,
    "avgGpa": 3.45,
    "avgSat": 1150,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 28,
    "slug": "san-diego-state-university",
    "name": "San Diego State University",
    "division": "D1",
    "state": "CA",
    "city": "San Diego",
    "acceptanceRate": 39,
    "tuitionIntl": 21000,
    "avgGpa": 3.6,
    "avgSat": 1230,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 29,
    "slug": "long-beach-state",
    "name": "Long Beach State",
    "division": "D1",
    "state": "CA",
    "city": "Long Beach",
    "acceptanceRate": 42,
    "tuitionIntl": 19000,
    "avgGpa": 3.52,
    "avgSat": 1150,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 30,
    "slug": "uc-irvine",
    "name": "UC Irvine",
    "division": "D1",
    "state": "CA",
    "city": "Irvine",
    "acceptanceRate": 26,
    "tuitionIntl": 46000,
    "avgGpa": 3.8,
    "avgSat": 1380,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 31,
    "slug": "uc-davis",
    "name": "UC Davis",
    "division": "D1",
    "state": "CA",
    "city": "Davis",
    "acceptanceRate": 42,
    "tuitionIntl": 46000,
    "avgGpa": 3.74,
    "avgSat": 1310,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 32,
    "slug": "fordham-university",
    "name": "Fordham University",
    "division": "D1",
    "state": "NY",
    "city": "Bronx",
    "acceptanceRate": 54,
    "tuitionIntl": 60000,
    "avgGpa": 3.6,
    "avgSat": 1320,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 33,
    "slug": "seton-hall-university",
    "name": "Seton Hall University",
    "division": "D1",
    "state": "NJ",
    "city": "South Orange",
    "acceptanceRate": 78,
    "tuitionIntl": 49000,
    "avgGpa": 3.45,
    "avgSat": 1220,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 34,
    "slug": "gonzaga-university",
    "name": "Gonzaga University",
    "division": "D1",
    "state": "WA",
    "city": "Spokane",
    "acceptanceRate": 73,
    "tuitionIntl": 52000,
    "avgGpa": 3.62,
    "avgSat": 1290,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 35,
    "slug": "creighton-university",
    "name": "Creighton University",
    "division": "D1",
    "state": "NE",
    "city": "Omaha",
    "acceptanceRate": 76,
    "tuitionIntl": 46000,
    "avgGpa": 3.65,
    "avgSat": 1270,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 36,
    "slug": "liberty-university",
    "name": "Liberty University",
    "division": "D1",
    "state": "VA",
    "city": "Lynchburg",
    "acceptanceRate": 96,
    "tuitionIntl": 25000,
    "avgGpa": 3.3,
    "avgSat": 1120,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 37,
    "slug": "sacred-heart-university",
    "name": "Sacred Heart University",
    "division": "D1",
    "state": "CT",
    "city": "Fairfield",
    "acceptanceRate": 66,
    "tuitionIntl": 48000,
    "avgGpa": 3.4,
    "avgSat": 1180,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 38,
    "slug": "cal-state-fullerton",
    "name": "Cal State Fullerton",
    "division": "D1",
    "state": "CA",
    "city": "Fullerton",
    "acceptanceRate": 60,
    "tuitionIntl": 19000,
    "avgGpa": 3.45,
    "avgSat": 1120,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 39,
    "slug": "university-of-utah",
    "name": "University of Utah",
    "division": "D1",
    "state": "UT",
    "city": "Salt Lake City",
    "acceptanceRate": 87,
    "tuitionIntl": 32000,
    "avgGpa": 3.55,
    "avgSat": 1230,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 40,
    "slug": "brigham-young-university",
    "name": "Brigham Young University",
    "division": "D1",
    "state": "UT",
    "city": "Provo",
    "acceptanceRate": 67,
    "tuitionIntl": 7000,
    "avgGpa": 3.78,
    "avgSat": 1330,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 41,
    "slug": "cal-state-san-marcos",
    "name": "Cal State San Marcos",
    "division": "D2",
    "state": "CA",
    "city": "San Marcos",
    "acceptanceRate": 84,
    "tuitionIntl": 19000,
    "avgGpa": 3.3,
    "avgSat": 1080,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 42,
    "slug": "cal-poly-pomona",
    "name": "Cal Poly Pomona",
    "division": "D2",
    "state": "CA",
    "city": "Pomona",
    "acceptanceRate": 55,
    "tuitionIntl": 21000,
    "avgGpa": 3.5,
    "avgSat": 1180,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 43,
    "slug": "azusa-pacific-university",
    "name": "Azusa Pacific University",
    "division": "D2",
    "state": "CA",
    "city": "Azusa",
    "acceptanceRate": 90,
    "tuitionIntl": 44000,
    "avgGpa": 3.35,
    "avgSat": 1130,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 44,
    "slug": "point-loma-nazarene-university",
    "name": "Point Loma Nazarene University",
    "division": "D2",
    "state": "CA",
    "city": "San Diego",
    "acceptanceRate": 70,
    "tuitionIntl": 42000,
    "avgGpa": 3.6,
    "avgSat": 1230,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 45,
    "slug": "cal-state-san-bernardino",
    "name": "Cal State San Bernardino",
    "division": "D2",
    "state": "CA",
    "city": "San Bernardino",
    "acceptanceRate": 88,
    "tuitionIntl": 19000,
    "avgGpa": 3.2,
    "avgSat": 1020,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 46,
    "slug": "hawaii-pacific-university",
    "name": "Hawaii Pacific University",
    "division": "D2",
    "state": "HI",
    "city": "Honolulu",
    "acceptanceRate": 77,
    "tuitionIntl": 32000,
    "avgGpa": 3.3,
    "avgSat": 1110,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 47,
    "slug": "chaminade-university",
    "name": "Chaminade University",
    "division": "D2",
    "state": "HI",
    "city": "Honolulu",
    "acceptanceRate": 91,
    "tuitionIntl": 29000,
    "avgGpa": 3.25,
    "avgSat": 1060,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 48,
    "slug": "grand-valley-state-university",
    "name": "Grand Valley State University",
    "division": "D2",
    "state": "MI",
    "city": "Allendale",
    "acceptanceRate": 88,
    "tuitionIntl": 20000,
    "avgGpa": 3.4,
    "avgSat": 1130,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 49,
    "slug": "university-of-tampa",
    "name": "University of Tampa",
    "division": "D2",
    "state": "FL",
    "city": "Tampa",
    "acceptanceRate": 41,
    "tuitionIntl": 33000,
    "avgGpa": 3.45,
    "avgSat": 1190,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 50,
    "slug": "nova-southeastern-university",
    "name": "Nova Southeastern University",
    "division": "D2",
    "state": "FL",
    "city": "Fort Lauderdale",
    "acceptanceRate": 76,
    "tuitionIntl": 38000,
    "avgGpa": 3.45,
    "avgSat": 1180,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 51,
    "slug": "rollins-college",
    "name": "Rollins College",
    "division": "D2",
    "state": "FL",
    "city": "Winter Park",
    "acceptanceRate": 50,
    "tuitionIntl": 58000,
    "avgGpa": 3.5,
    "avgSat": 1260,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 52,
    "slug": "barry-university",
    "name": "Barry University",
    "division": "D2",
    "state": "FL",
    "city": "Miami Shores",
    "acceptanceRate": 90,
    "tuitionIntl": 33000,
    "avgGpa": 3.1,
    "avgSat": 1010,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 53,
    "slug": "florida-southern-college",
    "name": "Florida Southern College",
    "division": "D2",
    "state": "FL",
    "city": "Lakeland",
    "acceptanceRate": 59,
    "tuitionIntl": 42000,
    "avgGpa": 3.4,
    "avgSat": 1150,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 54,
    "slug": "west-texas-a-m-university",
    "name": "West Texas A&M University",
    "division": "D2",
    "state": "TX",
    "city": "Canyon",
    "acceptanceRate": 92,
    "tuitionIntl": 11000,
    "avgGpa": 3.25,
    "avgSat": 1050,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 55,
    "slug": "texas-a-m-commerce",
    "name": "Texas A&M-Commerce",
    "division": "D2",
    "state": "TX",
    "city": "Commerce",
    "acceptanceRate": 87,
    "tuitionIntl": 14000,
    "avgGpa": 3.2,
    "avgSat": 1030,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 56,
    "slug": "colorado-school-of-mines",
    "name": "Colorado School of Mines",
    "division": "D2",
    "state": "CO",
    "city": "Golden",
    "acceptanceRate": 58,
    "tuitionIntl": 44000,
    "avgGpa": 3.8,
    "avgSat": 1380,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 57,
    "slug": "colorado-mesa-university",
    "name": "Colorado Mesa University",
    "division": "D2",
    "state": "CO",
    "city": "Grand Junction",
    "acceptanceRate": 81,
    "tuitionIntl": 20000,
    "avgGpa": 3.2,
    "avgSat": 1040,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 58,
    "slug": "bentley-university",
    "name": "Bentley University",
    "division": "D2",
    "state": "MA",
    "city": "Waltham",
    "acceptanceRate": 58,
    "tuitionIntl": 60000,
    "avgGpa": 3.6,
    "avgSat": 1320,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 59,
    "slug": "assumption-university",
    "name": "Assumption University",
    "division": "D2",
    "state": "MA",
    "city": "Worcester",
    "acceptanceRate": 83,
    "tuitionIntl": 49000,
    "avgGpa": 3.3,
    "avgSat": 1120,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 60,
    "slug": "adelphi-university",
    "name": "Adelphi University",
    "division": "D2",
    "state": "NY",
    "city": "Garden City",
    "acceptanceRate": 74,
    "tuitionIntl": 46000,
    "avgGpa": 3.45,
    "avgSat": 1170,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 61,
    "slug": "pace-university",
    "name": "Pace University",
    "division": "D2",
    "state": "NY",
    "city": "New York",
    "acceptanceRate": 83,
    "tuitionIntl": 51000,
    "avgGpa": 3.35,
    "avgSat": 1140,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 62,
    "slug": "queens-university-of-charlotte",
    "name": "Queens University of Charlotte",
    "division": "D2",
    "state": "NC",
    "city": "Charlotte",
    "acceptanceRate": 92,
    "tuitionIntl": 40000,
    "avgGpa": 3.25,
    "avgSat": 1080,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 63,
    "slug": "lenoir-rhyne-university",
    "name": "Lenoir-Rhyne University",
    "division": "D2",
    "state": "NC",
    "city": "Hickory",
    "acceptanceRate": 78,
    "tuitionIntl": 33000,
    "avgGpa": 3.3,
    "avgSat": 1060,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 64,
    "slug": "seattle-pacific-university",
    "name": "Seattle Pacific University",
    "division": "D2",
    "state": "WA",
    "city": "Seattle",
    "acceptanceRate": 91,
    "tuitionIntl": 50000,
    "avgGpa": 3.45,
    "avgSat": 1160,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 65,
    "slug": "western-washington-university",
    "name": "Western Washington University",
    "division": "D2",
    "state": "WA",
    "city": "Bellingham",
    "acceptanceRate": 91,
    "tuitionIntl": 27000,
    "avgGpa": 3.4,
    "avgSat": 1150,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 66,
    "slug": "mit",
    "name": "MIT",
    "division": "D3",
    "state": "MA",
    "city": "Cambridge",
    "acceptanceRate": 4,
    "tuitionIntl": 62000,
    "avgGpa": 3.97,
    "avgSat": 1550,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 67,
    "slug": "university-of-chicago",
    "name": "University of Chicago",
    "division": "D3",
    "state": "IL",
    "city": "Chicago",
    "acceptanceRate": 5,
    "tuitionIntl": 66000,
    "avgGpa": 3.95,
    "avgSat": 1540,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 68,
    "slug": "johns-hopkins-university",
    "name": "Johns Hopkins University",
    "division": "D3",
    "state": "MD",
    "city": "Baltimore",
    "acceptanceRate": 7,
    "tuitionIntl": 64000,
    "avgGpa": 3.94,
    "avgSat": 1530,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 69,
    "slug": "carnegie-mellon-university",
    "name": "Carnegie Mellon University",
    "division": "D3",
    "state": "PA",
    "city": "Pittsburgh",
    "acceptanceRate": 11,
    "tuitionIntl": 64000,
    "avgGpa": 3.91,
    "avgSat": 1520,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 70,
    "slug": "emory-university",
    "name": "Emory University",
    "division": "D3",
    "state": "GA",
    "city": "Atlanta",
    "acceptanceRate": 11,
    "tuitionIntl": 60000,
    "avgGpa": 3.88,
    "avgSat": 1480,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 71,
    "slug": "washington-university-in-st-louis",
    "name": "Washington University in St. Louis",
    "division": "D3",
    "state": "MO",
    "city": "St. Louis",
    "acceptanceRate": 12,
    "tuitionIntl": 62000,
    "avgGpa": 3.9,
    "avgSat": 1500,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 72,
    "slug": "nyu",
    "name": "NYU",
    "division": "D3",
    "state": "NY",
    "city": "New York",
    "acceptanceRate": 8,
    "tuitionIntl": 60000,
    "avgGpa": 3.85,
    "avgSat": 1480,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 73,
    "slug": "tufts-university",
    "name": "Tufts University",
    "division": "D3",
    "state": "MA",
    "city": "Medford",
    "acceptanceRate": 10,
    "tuitionIntl": 67000,
    "avgGpa": 3.91,
    "avgSat": 1490,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 74,
    "slug": "amherst-college",
    "name": "Amherst College",
    "division": "D3",
    "state": "MA",
    "city": "Amherst",
    "acceptanceRate": 9,
    "tuitionIntl": 67000,
    "avgGpa": 3.92,
    "avgSat": 1500,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 75,
    "slug": "williams-college",
    "name": "Williams College",
    "division": "D3",
    "state": "MA",
    "city": "Williamstown",
    "acceptanceRate": 9,
    "tuitionIntl": 65000,
    "avgGpa": 3.93,
    "avgSat": 1510,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 76,
    "slug": "middlebury-college",
    "name": "Middlebury College",
    "division": "D3",
    "state": "VT",
    "city": "Middlebury",
    "acceptanceRate": 13,
    "tuitionIntl": 64000,
    "avgGpa": 3.88,
    "avgSat": 1470,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 77,
    "slug": "bowdoin-college",
    "name": "Bowdoin College",
    "division": "D3",
    "state": "ME",
    "city": "Brunswick",
    "acceptanceRate": 9,
    "tuitionIntl": 63000,
    "avgGpa": 3.9,
    "avgSat": 1480,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 78,
    "slug": "claremont-mckenna-college",
    "name": "Claremont McKenna College",
    "division": "D3",
    "state": "CA",
    "city": "Claremont",
    "acceptanceRate": 11,
    "tuitionIntl": 64000,
    "avgGpa": 3.89,
    "avgSat": 1480,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 79,
    "slug": "pomona-college",
    "name": "Pomona College",
    "division": "D3",
    "state": "CA",
    "city": "Claremont",
    "acceptanceRate": 7,
    "tuitionIntl": 62000,
    "avgGpa": 3.92,
    "avgSat": 1500,
    "selectivity": "elite",
    "majors": [
      "Computer Science",
      "Economics",
      "Engineering",
      "Biology",
      "Political Science"
    ]
  },
  {
    "id": 80,
    "slug": "occidental-college",
    "name": "Occidental College",
    "division": "D3",
    "state": "CA",
    "city": "Los Angeles",
    "acceptanceRate": 35,
    "tuitionIntl": 62000,
    "avgGpa": 3.65,
    "avgSat": 1350,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 81,
    "slug": "chapman-university",
    "name": "Chapman University",
    "division": "D3",
    "state": "CA",
    "city": "Orange",
    "acceptanceRate": 60,
    "tuitionIntl": 62000,
    "avgGpa": 3.6,
    "avgSat": 1280,
    "selectivity": "selective",
    "majors": [
      "Business",
      "Engineering",
      "Communications",
      "Kinesiology",
      "Computer Science"
    ]
  },
  {
    "id": 82,
    "slug": "university-of-redlands",
    "name": "University of Redlands",
    "division": "D3",
    "state": "CA",
    "city": "Redlands",
    "acceptanceRate": 70,
    "tuitionIntl": 56000,
    "avgGpa": 3.45,
    "avgSat": 1170,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 83,
    "slug": "whittier-college",
    "name": "Whittier College",
    "division": "D3",
    "state": "CA",
    "city": "Whittier",
    "acceptanceRate": 85,
    "tuitionIntl": 49000,
    "avgGpa": 3.2,
    "avgSat": 1080,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 84,
    "slug": "case-western-reserve-university",
    "name": "Case Western Reserve University",
    "division": "D3",
    "state": "OH",
    "city": "Cleveland",
    "acceptanceRate": 27,
    "tuitionIntl": 62000,
    "avgGpa": 3.85,
    "avgSat": 1450,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 85,
    "slug": "denison-university",
    "name": "Denison University",
    "division": "D3",
    "state": "OH",
    "city": "Granville",
    "acceptanceRate": 24,
    "tuitionIntl": 62000,
    "avgGpa": 3.75,
    "avgSat": 1370,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 86,
    "slug": "kenyon-college",
    "name": "Kenyon College",
    "division": "D3",
    "state": "OH",
    "city": "Gambier",
    "acceptanceRate": 32,
    "tuitionIntl": 68000,
    "avgGpa": 3.78,
    "avgSat": 1390,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 87,
    "slug": "trinity-university",
    "name": "Trinity University",
    "division": "D3",
    "state": "TX",
    "city": "San Antonio",
    "acceptanceRate": 31,
    "tuitionIntl": 50000,
    "avgGpa": 3.72,
    "avgSat": 1370,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 88,
    "slug": "babson-college",
    "name": "Babson College",
    "division": "D3",
    "state": "MA",
    "city": "Wellesley",
    "acceptanceRate": 22,
    "tuitionIntl": 56000,
    "avgGpa": 3.7,
    "avgSat": 1400,
    "selectivity": "highly_selective",
    "majors": [
      "Business",
      "Computer Science",
      "Engineering",
      "Psychology",
      "Biology"
    ]
  },
  {
    "id": 89,
    "slug": "ithaca-college",
    "name": "Ithaca College",
    "division": "D3",
    "state": "NY",
    "city": "Ithaca",
    "acceptanceRate": 77,
    "tuitionIntl": 50000,
    "avgGpa": 3.4,
    "avgSat": 1180,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 90,
    "slug": "springfield-college",
    "name": "Springfield College",
    "division": "D3",
    "state": "MA",
    "city": "Springfield",
    "acceptanceRate": 80,
    "tuitionIntl": 44000,
    "avgGpa": 3.3,
    "avgSat": 1110,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 91,
    "slug": "keiser-university",
    "name": "Keiser University",
    "division": "NAIA",
    "state": "FL",
    "city": "West Palm Beach",
    "acceptanceRate": 95,
    "tuitionIntl": 23000,
    "avgGpa": 3.1,
    "avgSat": 1000,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 92,
    "slug": "ave-maria-university",
    "name": "Ave Maria University",
    "division": "NAIA",
    "state": "FL",
    "city": "Ave Maria",
    "acceptanceRate": 80,
    "tuitionIntl": 28000,
    "avgGpa": 3.3,
    "avgSat": 1100,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 93,
    "slug": "southeastern-university",
    "name": "Southeastern University",
    "division": "NAIA",
    "state": "FL",
    "city": "Lakeland",
    "acceptanceRate": 61,
    "tuitionIntl": 30000,
    "avgGpa": 3.25,
    "avgSat": 1080,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 94,
    "slug": "william-carey-university",
    "name": "William Carey University",
    "division": "NAIA",
    "state": "MS",
    "city": "Hattiesburg",
    "acceptanceRate": 62,
    "tuitionIntl": 16000,
    "avgGpa": 3.4,
    "avgSat": 1100,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 95,
    "slug": "lindsey-wilson-college",
    "name": "Lindsey Wilson College",
    "division": "NAIA",
    "state": "KY",
    "city": "Columbia",
    "acceptanceRate": 70,
    "tuitionIntl": 28000,
    "avgGpa": 3.15,
    "avgSat": 1020,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 96,
    "slug": "georgetown-college",
    "name": "Georgetown College",
    "division": "NAIA",
    "state": "KY",
    "city": "Georgetown",
    "acceptanceRate": 85,
    "tuitionIntl": 42000,
    "avgGpa": 3.25,
    "avgSat": 1060,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 97,
    "slug": "campbellsville-university",
    "name": "Campbellsville University",
    "division": "NAIA",
    "state": "KY",
    "city": "Campbellsville",
    "acceptanceRate": 78,
    "tuitionIntl": 28000,
    "avgGpa": 3.2,
    "avgSat": 1030,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 98,
    "slug": "indiana-wesleyan-university",
    "name": "Indiana Wesleyan University",
    "division": "NAIA",
    "state": "IN",
    "city": "Marion",
    "acceptanceRate": 78,
    "tuitionIntl": 30000,
    "avgGpa": 3.45,
    "avgSat": 1130,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 99,
    "slug": "marian-university",
    "name": "Marian University",
    "division": "NAIA",
    "state": "IN",
    "city": "Indianapolis",
    "acceptanceRate": 65,
    "tuitionIntl": 40000,
    "avgGpa": 3.35,
    "avgSat": 1090,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 100,
    "slug": "taylor-university",
    "name": "Taylor University",
    "division": "NAIA",
    "state": "IN",
    "city": "Upland",
    "acceptanceRate": 69,
    "tuitionIntl": 40000,
    "avgGpa": 3.6,
    "avgSat": 1220,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 101,
    "slug": "olivet-nazarene-university",
    "name": "Olivet Nazarene University",
    "division": "NAIA",
    "state": "IL",
    "city": "Bourbonnais",
    "acceptanceRate": 62,
    "tuitionIntl": 40000,
    "avgGpa": 3.35,
    "avgSat": 1100,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 102,
    "slug": "saint-ambrose-university",
    "name": "Saint Ambrose University",
    "division": "NAIA",
    "state": "IA",
    "city": "Davenport",
    "acceptanceRate": 75,
    "tuitionIntl": 36000,
    "avgGpa": 3.3,
    "avgSat": 1080,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 103,
    "slug": "grand-view-university",
    "name": "Grand View University",
    "division": "NAIA",
    "state": "IA",
    "city": "Des Moines",
    "acceptanceRate": 97,
    "tuitionIntl": 32000,
    "avgGpa": 3.2,
    "avgSat": 1040,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 104,
    "slug": "benedictine-college",
    "name": "Benedictine College",
    "division": "NAIA",
    "state": "KS",
    "city": "Atchison",
    "acceptanceRate": 97,
    "tuitionIntl": 34000,
    "avgGpa": 3.45,
    "avgSat": 1140,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 105,
    "slug": "midamerica-nazarene-university",
    "name": "MidAmerica Nazarene University",
    "division": "NAIA",
    "state": "KS",
    "city": "Olathe",
    "acceptanceRate": 73,
    "tuitionIntl": 33000,
    "avgGpa": 3.25,
    "avgSat": 1050,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 106,
    "slug": "oklahoma-city-university",
    "name": "Oklahoma City University",
    "division": "NAIA",
    "state": "OK",
    "city": "Oklahoma City",
    "acceptanceRate": 71,
    "tuitionIntl": 33000,
    "avgGpa": 3.55,
    "avgSat": 1190,
    "selectivity": "moderate",
    "majors": [
      "Business",
      "Sports Management",
      "Communications",
      "Kinesiology",
      "Psychology"
    ]
  },
  {
    "id": 107,
    "slug": "vanguard-university",
    "name": "Vanguard University",
    "division": "NAIA",
    "state": "CA",
    "city": "Costa Mesa",
    "acceptanceRate": 74,
    "tuitionIntl": 40000,
    "avgGpa": 3.25,
    "avgSat": 1060,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 108,
    "slug": "the-master-s-university",
    "name": "The Master's University",
    "division": "NAIA",
    "state": "CA",
    "city": "Santa Clarita",
    "acceptanceRate": 80,
    "tuitionIntl": 30000,
    "avgGpa": 3.45,
    "avgSat": 1130,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 109,
    "slug": "westmont-college",
    "name": "Westmont College",
    "division": "NAIA",
    "state": "CA",
    "city": "Santa Barbara",
    "acceptanceRate": 83,
    "tuitionIntl": 53000,
    "avgGpa": 3.65,
    "avgSat": 1250,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  },
  {
    "id": 110,
    "slug": "corban-university",
    "name": "Corban University",
    "division": "NAIA",
    "state": "OR",
    "city": "Salem",
    "acceptanceRate": 81,
    "tuitionIntl": 38000,
    "avgGpa": 3.35,
    "avgSat": 1090,
    "selectivity": "accessible",
    "majors": [
      "Business",
      "Sports Management",
      "Exercise Science",
      "Communications",
      "Criminal Justice"
    ]
  }
];
