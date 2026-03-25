import s from "./Teams.module.css";

export const Teams = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.icon}>AB</div>
      <div>
        <div className={s.label}>Main Workspace</div>
        <div className={s.subtitle}>ASAAS</div>
      </div>
    </div>
  );
};
