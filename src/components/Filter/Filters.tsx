import React, { useState } from 'react';
import Styles from "./styles.module.css";
import FilterIcon from "../../assets/filter.svg";

import { DOG_BREEDS } from "../../../backend/src/enums/breed.enum";
import { DOG_SEXES } from "../../../backend/src/enums/sex.enum";
import { DOG_TEMPERAMENTS } from "../../../backend/src/enums/temperament.enum";

export interface FilterData {
  breed: string;
  sex: string;
  temperament: string;
  age: number;
}

interface FiltersProps {
  onFilterChange: (data: FilterData) => void;
}

export function Filters({ onFilterChange }: FiltersProps) {
  const [breed, setBreed] = useState("");
  const [sex, setSex] = useState("");
  const [temperament, setTemperament] = useState("");
  const [age, setAge] = useState(30);

  const formatEnum = (text: string) =>
    text.replace("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  const handleUpdate = (updates: Partial<FilterData>) => {
    const newData: FilterData = {
      breed: updates.breed !== undefined ? updates.breed : breed,
      sex: updates.sex !== undefined ? updates.sex : sex,
      temperament: updates.temperament !== undefined ? updates.temperament : temperament,
      age: updates.age !== undefined ? updates.age : age,
    };
    onFilterChange(newData);
  };

  return (
    <div className={Styles.container}>
      <div className={Styles.filtersCard}>
        <div className={Styles.filtersHeader}>
          <img src={FilterIcon} alt="Filtro" />
          <h2>Filtros</h2>
        </div>

        <div className={Styles.filtersContent}>
          {/* Raça */}
          <div className={Styles.filter}>
            <label>Raça:</label>
            <select
              value={breed}
              onChange={(e) => {
                setBreed(e.target.value);
                handleUpdate({ breed: e.target.value });
              }}
            >
              <option value="">Todas as raças</option>
              {DOG_BREEDS.map((b) => (
                <option key={b} value={b}>{formatEnum(b)}</option>
              ))}
            </select>
          </div>

          {/* Sexo */}
          <div className={Styles.filter}>
            <label>Sexo:</label>
            <select
              value={sex}
              onChange={(e) => {
                setSex(e.target.value);
                handleUpdate({ sex: e.target.value });
              }}
            >
              <option value="">Todos</option>
              {DOG_SEXES.map((s) => (
                <option key={s} value={s}>{formatEnum(s)}</option>
              ))}
            </select>
          </div>

          {/* Temperamento */}
          <div className={Styles.filter}>
            <label>Temperamento:</label>
            <select
              value={temperament}
              onChange={(e) => {
                setTemperament(e.target.value);
                handleUpdate({ temperament: e.target.value });
              }}
            >
              <option value="">Todos</option>
              {DOG_TEMPERAMENTS.map((t) => (
                <option key={t} value={t}>{formatEnum(t)}</option>
              ))}
            </select>
          </div>

          {/* Idade */}
          <div className={Styles.filter}>
            <label>Idade: <strong>{age} anos</strong></label>
            <input
              type="range"
              min="0"
              max="30"
              value={age}
              onChange={(e) => {
                const val = Number(e.target.value);
                setAge(val);
                handleUpdate({ age: val });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}