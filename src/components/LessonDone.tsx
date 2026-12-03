import { toggleLesson } from '../lib/progress';
import { displayCode } from '../lib/lessonCode';
import { useProgress } from '../lib/useProgress';
import '../styles/lesson.css';

interface Props {
  id: string;
}

export default function LessonDone({ id }: Props) {
  const { data } = useProgress();
  const done = id in data.lessons;
  const code = displayCode(id);

  return (
    <section className="ld" aria-label="Selesai belajar">
      {done ? (
        <>
          <p className="ld-text" role="status">
            Lesson {code} selesai.
          </p>
          <button type="button" className="btn btn-secondary" onClick={() => toggleLesson(id)}>
            Batalkan
          </button>
        </>
      ) : (
        <>
          <p className="ld-text" role="status">
            Sudah paham dan latihan cukup? Tandai supaya kotak {code} di papan terisi.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => toggleLesson(id)}>
            Tandai lesson selesai
          </button>
        </>
      )}
    </section>
  );
}
