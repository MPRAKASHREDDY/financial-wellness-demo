
import React, { useState } from "react";
import Tooltip from "./Tooltip";
import tooltipData from "../data/tooltipData";
import "./ActionPlan.css";
import participants from "../data/participantData";

function ActionPlan() {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [language, setLanguage] = useState("en");
  const [selectedParticipant, setSelectedParticipant] = useState("A");

  const participant = participants.find(
    (item) => item.id === selectedParticipant
  );

  const canAccessTools =
    participant &&
    participant.eligible &&
    participant.active &&
    participant.quizSubmitted;

  const getAccessMessage = () => {
    if (!participant) {
      return language === "es"
        ? "Participante no encontrado."
        : "Participant not found.";
    }

    if (!participant.eligible) {
      return language === "es"
        ? "No es elegible para acceder a las herramientas de bienestar financiero."
        : "You are not eligible to access Financial Wellness tools.";
    }

    if (!participant.active) {
      return language === "es"
        ? "Su cuenta está inactiva. Comuníquese con soporte."
        : "Your account is inactive. Please contact support.";
    }

    if (!participant.quizSubmitted) {
      return language === "es"
        ? "Complete el cuestionario de bienestar financiero para acceder a estas herramientas."
        : "Please submit your Financial Wellness Quiz to access these tools.";
    }

    return "";
  };

  const cards = [
    {
      id: "buildSavings",
      title: {
        en: "Build Savings",
        es: "Crear ahorros"
      },
      icon: "💰"
    },
    {
      id: "manageDebt",
      title: {
        en: "Manage Debt",
        es: "Administrar deudas"
      },
      icon: "💳"
    },
    {
      id: "retirementWithoutMatch",
      title: {
        en: "Retirement (without ER Match)",
        es: "Jubilación (sin aporte del empleador)"
      },
      icon: "🏦"
    },
    {
      id: "retirementWithMatch",
      title: {
        en: "Retirement (with ER Match)",
        es: "Jubilación (con aporte del empleador)"
      },
      icon: "👥"
    }
  ];

  const openTooltip = (tooltipId) => {
    setActiveTooltip(tooltipId);
  };

  const closeTooltip = () => {
    setActiveTooltip(null);
  };

  return (
    <div className="action-plan">

      <div className="participant-selector">
        <label>
          {language === "es" ? "Seleccionar participante: " : "Select Participant: "}
        </label>

        <select
          value={selectedParticipant}
          onChange={(e) => {
            setSelectedParticipant(e.target.value);
            setActiveTooltip(null);
          }}
        >
          {participants.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div className="language-switch">
        <button
          onClick={() => {
            setLanguage("en");
            setActiveTooltip(null);
          }}
          className={language === "en" ? "active" : ""}
        >
          English
        </button>

        <button
          onClick={() => {
            setLanguage("es");
            setActiveTooltip(null);
          }}
          className={language === "es" ? "active" : ""}
        >
          Español
        </button>
      </div>

      {canAccessTools ? (
        <>
          <h1>
            {language === "es"
              ? "Bienestar financiero – Plan de acción"
              : "Financial Wellness – Action Plan"}
          </h1>

          <h2>
            {language === "es"
              ? "Explore sus herramientas de bienestar financiero"
              : "Explore your financial wellness tools"}
          </h2>

          <div className="suggested-focus">
            <h3>
              {tooltipData[language].suggestedFocus.title}

              <div className="tooltip-anchor">
                <button
                  className="info-button"
                  onClick={() => openTooltip("suggestedFocus")}
                >
                  ⓘ
                </button>

                {activeTooltip === "suggestedFocus" && (
                  <Tooltip
                    data={tooltipData[language].suggestedFocus}
                    onClose={closeTooltip}
                  />
                )}
              </div>
            </h3>
          </div>

          <div className="cards-container">
            {cards.map((card) => (
              <div className="action-card" key={card.id}>
                <div className="card-icon">
                  {card.icon}
                </div>

                <h3>{card.title[language]}</h3>

                <div className="tooltip-anchor">
                  <button
                    className="info-button"
                    onClick={() => openTooltip(card.id)}
                  >
                    ⓘ
                  </button>

                  {activeTooltip === card.id && (
                    <Tooltip
                      data={tooltipData[language][card.id]}
                      onClose={closeTooltip}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="access-message">
          <h2>{getAccessMessage()}</h2>
        </div>
      )}

    </div>
  );
}

export default ActionPlan;
