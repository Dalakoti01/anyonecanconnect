"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, MapPin, Clock } from "lucide-react";

const PRIMARY = "#0066CC";
const SECONDARY = "#00C851";

const hiringData = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Senior Frontend Dev",
    location: "San Francisco, CA",
    experience: "5 years",
    applied: "2 days ago",
    skills: ["React", "TypeScript", "Node.js"],
    avatar: "https://i.pravatar.cc/150?u=1",
  },
];

const mentorData = [
  {
    id: 4,
    name: "Dr. Emily Chen",
    role: "Data Science Mentor",
    location: "Boston, MA",
    experience: "8 years",
    applied: "5 hours ago",
    skills: ["Python", "ML", "Teaching"],
    avatar: "https://i.pravatar.cc/150?u=4",
  },
];

function CardStack({ title, data }) {
  const [cards, setCards] = useState(data);

  const handleAction = (id) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>

      <div className="relative h-[360px] sm:h-[400px] w-full">
        <AnimatePresence>
          {cards.length > 0 ? (
            cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{
                  scale: 1 - index * 0.05,
                  y: index * 15,
                  opacity: 1 - index * 0.2,
                }}
                animate={{
                  scale: 1 - index * 0.05,
                  y: index * 15,
                  opacity: 1 - index * 0.2,
                  zIndex: cards.length - index,
                }}
                exit={{
                  x: 200,
                  opacity: 0,
                  rotate: 20,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="absolute inset-0 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={card.avatar}
                    alt={card.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-base sm:text-lg">
                      {card.name}
                    </h4>
                    <p
                      className="font-medium text-sm"
                      style={{ color: PRIMARY }}
                    >
                      {card.role}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {card.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {card.applied}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4 flex-1">
                  <p className="text-sm text-gray-600 mb-3">
                    Experienced professional with {card.experience}.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {card.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAction(card.id)}
                    className="flex-1 py-2 sm:py-3 rounded-xl border border-red-100 text-red-600 font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Reject
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAction(card.id)}
                    className="flex-1 py-2 sm:py-3 rounded-xl text-white font-medium flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    style={{ backgroundColor: SECONDARY }}
                  >
                    <Check className="w-4 h-4" />
                    Approve
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <Check className="w-12 h-12 mb-2 opacity-20" />
              <p>All caught up!</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ApprovalCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      <CardStack title="Hiring Assistant Approvals" data={hiringData} />
      <CardStack title="Mentor Approvals" data={mentorData} />
    </div>
  );
}
