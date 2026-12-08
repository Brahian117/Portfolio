import { motion } from "framer-motion";
import { skillCategories } from "../../../data/skills";

export const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-24 flex flex-col items-center text-center
                 px-6 sm:px-12 md:px-24 py-24
                 bg-surface-light dark:bg-surface-dark
                 text-text-light dark:text-text-dark"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-4">Skills</h2>

      <p className="max-w-xl mb-12 text-lg text-text-muted-light dark:text-text-muted-dark">
        Technologies and tools I enjoy working with.
      </p>

      <div className="grid w-full max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left">
        {skillCategories.map((category, ci) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1, duration: 0.6 }}
            className="rounded-xl border border-border-light dark:border-border-dark p-5"
          >
            <h3 className="flex items-center gap-2 font-semibold mb-4">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: category.color }}
                aria-hidden="true"
              />
              {category.name}
            </h3>

            <ul className="flex flex-col gap-3">
              {category.skills.map(({ name, Icon }) => (
                <li key={name} className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                    style={{ backgroundColor: `${category.color}1f`, color: category.color }}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-text-light dark:text-text-dark">{name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
