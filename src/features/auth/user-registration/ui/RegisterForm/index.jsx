import { useMemo } from "react";

import Input from "@/shared/ui/Input";
import Select from "@/shared/ui/Select";
import RadioGroup from "@/shared/ui/RadioGroup";
import Checkbox from "@/shared/ui/Checkbox";
import Textarea from "@/shared/ui/Textarea";
import DatePicker from "@/shared/ui/DatePicker";
import { useRegisterUserMutation } from "@/entities/user/api/userApi";
import useRegisterForm from "../../model/useRegisterForm";
import ImagePicker from "@/shared/ui/ImagePicker";

const LANG_OPTIONS = [
  { value: "uk", label: "Українська" },
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
  { value: "pl", label: "Polski" },
  { value: "fr", label: "Français" },
  { value: "es", label: "Español" },
  { value: "it", label: "Italiano" },
  { value: "cz", label: "Čeština" },
  { value: "sk", label: "Slovenčina" },
  { value: "hu", label: "Magyar" },
];

const EDU_OPTIONS = [
  { value: "school", label: "Школа" },
  { value: "college", label: "Коледж" },
  { value: "bachelor", label: "Бакалавр" },
  { value: "master", label: "Магістр" },
  { value: "phd", label: "PhD" },
];

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    control,
    field: { Controller, errors },
    setValue,
    watch,
    reset,
    formState: { isSubmitting, isValid },
  } = useRegisterForm();

  const [registerUser, { isLoading, isSuccess, isError, error }] =
    useRegisterUserMutation();

  const submit = async (values) => {
    await registerUser(values).unwrap();
    reset();
  };

  const languagesValue = watch("languages") || [];

  const langHandlers = useMemo(
    () => ({
      onChange: (e) => {
        const selected = Array.from(e.target.selectedOptions).map(
          (o) => o.value
        );
        setValue("languages", selected, { shouldValidate: true });
      },
    }),
    [setValue]
  );

  return (
    <form
      onSubmit={handleSubmit(submit)}
      style={{
        maxWidth: 880,
        margin: "24px auto",
        padding: 24,
        border: "1px solid #e2e8f0",
        borderRadius: 16,
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: 18 }}>Реєстрація користувача</h2>
      <Input
        label="Нікнейм"
        placeholder="andrii_dev"
        error={errors.nickName?.message}
        {...register("nickName")}
      />
      <Input
        label="Вік"
        type="number"
        placeholder="18"
        error={errors.age?.message}
        {...register("age")}
      />
      <Input
        label="Заробітна плата"
        type="number"
        placeholder="вкажіть ЗП"
        error={errors.salary?.message}
        {...register("salary")}
      />
      <Input
        label="Email"
        placeholder="name@example.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <Select
        label="Освіта"
        error={errors.education?.message}
        options={EDU_OPTIONS}
        {...register("education")}
      />
      <Input
        label="Стаж (роки)"
        type="number"
        placeholder="0"
        error={errors.experienceYears?.message}
        {...register("experienceYears")}
      />

      {/* MULTISELECT для мов */}
      <Select
        label="Мови"
        multiple
        error={errors.languages?.message}
        value={languagesValue}
        onChange={langHandlers.onChange}
        options={LANG_OPTIONS}
      />

      {/* Radio: одружений */}
      <Controller
        control={control}
        name="married"
        render={({ field }) => (
          <RadioGroup
            label="Одружений(а)?"
            name="married"
            value={field.value}
            onChange={field.onChange}
            error={errors.married?.message}
            options={[
              { value: "yes", label: "Так" },
              { value: "no", label: "Ні" },
            ]}
          />
        )}
      />

      {/* Checkbox: авто */}
      <Controller
        control={control}
        name="hasCar"
        render={({ field }) => (
          <Checkbox
            label="Є власне авто"
            checked={!!field.value}
            onChange={field.onChange}
            error={errors.hasCar?.message}
          />
        )}
      />

      <Textarea
        label="Пріоритети (коротко)"
        placeholder="Що для вас важливо на проєкті..."
        error={errors.priorities?.message}
        {...register("priorities")}
      />

      <DatePicker
        label="Дата народження"
        error={errors.birthDate?.message}
        {...register("birthDate")}
      />

      {/* Період навчання */}
      {/* <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Controller
          control={control}
          name="studyPeriod.start"
          render={({ field }) => (
            <DatePicker
              label="Початок навчання"
              error={errors?.studyPeriod?.start?.message}
              {...field}
            />
          )}
        />
        <Controller
          control={control}
          name="studyPeriod.end"
          render={({ field }) => (
            <DatePicker
              label="Кінець навчання"
              error={errors?.studyPeriod?.end?.message}
              {...field}
            />
          )}
        />
      </div> */}
      <div style={{ display: "flex", gap: "10px" }}>
        <div>
          <label>Початкова дата:</label>
          <Controller
            name="studyPeriod.start"
            control={control}
            render={({ field }) => <input type="date" {...field} />}
          />
        </div>

        <div>
          <label>Кінцева дата:</label>
          <Controller
            name="studyPeriod.end"
            control={control}
            render={({ field }) => <input type="date" {...field} />}
          />
        </div>
      </div>
      {/* Помилки з кастомних тестів на об'єкті */}

      {errors.studyPeriod?.end && (
        <p style={{ color: "red", marginTop: "5px" }}>
          {errors.studyPeriod.end.message}
        </p>
      )}

      {/* <div>
        {errors?.start?.message || errors.studyPeriod?.end?.message || '---'}
      </div> */}
      {/* {errors?.studyPeriod?.message && (
        <div style={{ color: 'red', fontSize: 12, marginTop: 6 }}>
          {errors.studyPeriod.message}
        </div>
      )} */}

      {/* Додаткові поля */}
      <Input
        label="Телефон (опц.)"
        placeholder="+380..."
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Input
        label="Вебсайт (опц.)"
        placeholder="https://..."
        error={errors.website?.message}
        {...register("website")}
      />

      {/* Паролі */}
      <Input
        label="Пароль"
        type="password"
        placeholder="********"
        error={errors.password?.message}
        {...register("password")}
      />
      <Input
        label="Підтвердження паролю"
        type="password"
        placeholder="********"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700">Фото</label>
        <Controller
          name="photo"
          control={control}
          defaultValue=""
          render={({ field }) => <ImagePicker {...field} />}
        />
        {errors.photo && (
          <p className="mt-1 text-sm text-red-600">{errors.photo.message}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <button
          type="submit"
          disabled={isSubmitting || isLoading || !isValid}
          style={{
            padding: "10px 16px",
            borderRadius: 10,
            border: "1px solid #0ea5e9",
            background: "#0ea5e9",
            color: "white",
            cursor: "pointer",
            opacity: isSubmitting || isLoading || !isValid ? 0.7 : 1,
          }}
        >
          Зареєструвати
        </button>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 16px",
            borderRadius: 10,
            border: "1px solid #cbd5e1",
            background: "white",
            cursor: "pointer",
            color: "black",
          }}
        >
          Скинути
        </button>
      </div>

      {/* Нотифікації запиту */}
      {isSuccess && (
        <div style={{ marginTop: 12, color: "#059669" }}>
          Успіх! Користувача збережено у Firestore (колекція <b>users</b>).
        </div>
      )}
      {isError && (
        <div style={{ marginTop: 12, color: "#e11d48" }}>
          Помилка: {error?.error || "Не вдалося зберегти"}
        </div>
      )}
    </form>
  );
};

export default RegisterForm;
