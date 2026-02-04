import { useEffect, useState } from 'react';
import styles from "./styles.module.css";
import { Filters } from '../Filter/Filters';
import type { FilterData } from '../Filter/Filters';

interface Dog {
  id: string;
  name: string;
  breed: string;
  birth_date: string;
  age: number;
  sex: "MALE" | "FEMALE";
  temperament: "CALM" | "AGGRESSIVE" | "AFFECTIONATE";
}

interface Retorno {
  success: string;
  data: Dog[];
}

export function DogList() {
  const [dogs, setDogs] = useState<Retorno | null>(null);
  const [loading, setLoading] = useState(true);


  const [filters, setFilters] = useState<FilterData>({
    breed: '',
    sex: '',
    temperament: '',
    age: 30
  });

  const [page, setPage] = useState(1);
  const LIMIT = 10;

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    const fetchDogs = async () => {
      setLoading(true);

      try {
        const params = new URLSearchParams();
        params.append('limit', LIMIT.toString());
        params.append('page', page.toString());
        params.append('maxAge', filters.age.toString());

        if (filters.breed) params.append('breed', filters.breed);
        if (filters.sex) params.append('sex', filters.sex);
        if (filters.temperament) params.append('temperament', filters.temperament);

        const response = await fetch(
          `http://localhost:3000/api/dogs?${params.toString()}`
        );

        const result: Retorno = await response.json();

        const hoje = new Date();
        const dogsWithAge = result.data.map(dog => {
          const nascimento = new Date(dog.birth_date);
          let anos = hoje.getFullYear() - nascimento.getFullYear();
          const m = hoje.getMonth() - nascimento.getMonth();
          if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
            anos--;
          }
          return { ...dog, age: anos };
        });

        setDogs({ ...result, data: dogsWithAge });
      } catch (error) {
        console.error("Erro ao buscar cães:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDogs();
  }, [filters, page]);

  return (
    <div>
      
      <Filters onFilterChange={(data: FilterData) => setFilters(data)} />

      <div className={styles.tableContainer}>
        {loading ? (
          <p>Carregando...</p>
        ) : (
          <>
            <table id="listaDogs">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Idade</th>
                  <th>Raça</th>
                  <th>Sexo</th>
                  <th>Temperamento</th>
                </tr>
              </thead>
              <tbody>
                {dogs?.data.map((dog) => (
                  <tr key={dog.id}>
                    <td>{dog.name}</td>
                    <td>{dog.age} anos</td>
                    <td>{dog.breed}</td>
                    <td>{dog.sex}</td>
                    <td>{dog.temperament}</td>
                  </tr>
                ))}
              </tbody>
            </table>

         
            <div className={styles.pagination}>
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                ⬅ Anterior
              </button>

              <span>Página {page}</span>

              <button
                disabled={(dogs?.data.length ?? 0) < LIMIT}
                onClick={() => setPage((p) => p + 1)}
              >
                Próxima ➡
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
