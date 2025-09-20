import { useGetAllUsersQuery } from '@/entities/user/api/userApi'
const formatDate = (dateString) => {
  if (!dateString) return 'Не вказано'
  const date = new Date(dateString.seconds * 1000)
  return date.toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const TestFormUsersList = () => {
  const { data: users, isLoading, error } = useGetAllUsersQuery()
  console.log('--- users')
  console.log(users)

  if (isLoading) return <div className="p-4">Завантаження...</div>
  if (error) return <div className="p-4 text-red-600">{error}</div>

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Список користувачів
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform hover:scale-105"
          >
            {user.photo ? (
              <img
                src={user.photo}
                alt={user.nickName || 'User photo'}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-6xl font-bold mb-4">
                ?
              </div>
            )}

            <h3 className="text-2xl font-semibold text-gray-900 mb-1">
              {user.nickName || 'Невідомий'}
            </h3>
            <p className="text-gray-600 mb-4">
              {user.email || 'Електронна пошта не вказана'}
            </p>

            <div className="border-t border-gray-200 w-full pt-4 mt-4 text-left">
              <p className="text-sm text-gray-800 mb-2">
                <span className="font-medium">Вік:</span>{' '}
                {user.age || 'Не вказано'}
              </p>
              <p className="text-sm text-gray-800 mb-2">
                <span className="font-medium">Дата народження:</span>{' '}
                {formatDate(user.birthDate)}
              </p>
              <p className="text-sm text-gray-800 mb-2">
                <span className="font-medium">Телефон:</span>{' '}
                {user.phone || 'Не вказано'}
              </p>
              <p className="text-sm text-gray-800 mb-2">
                <span className="font-medium">Вебсайт:</span>{' '}
                {user.website ? (
                  <a
                    href={user.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Посилання
                  </a>
                ) : (
                  'Не вказано'
                )}
              </p>

              <div className="mt-4">
                <p className="font-medium text-gray-900 mb-1">
                  Освіта та досвід:
                </p>
                <ul className="list-disc list-inside text-sm text-gray-800">
                  <li>
                    <span className="font-normal">Освіта:</span>{' '}
                    {user.education || 'Не вказано'}
                  </li>
                  <li>
                    <span className="font-normal">Роки досвіду:</span>{' '}
                    {user.experienceYears || 'Не вказано'}
                  </li>
                  <li>
                    <span className="font-normal">Період навчання:</span>
                    {user.studyPeriod?.start && user.studyPeriod?.end
                      ? `${formatDate(user.studyPeriod.start)} - ${formatDate(
                          user.studyPeriod.end
                        )}`
                      : 'Не вказано'}
                  </li>
                </ul>
              </div>

              <div className="mt-4">
                <p className="font-medium text-gray-900 mb-1">Інше:</p>
                <ul className="list-disc list-inside text-sm text-gray-800">
                  <li>
                    <span className="font-normal">Шлюбний стан:</span>{' '}
                    {user.married || 'Не вказано'}
                  </li>
                  <li>
                    <span className="font-normal">Наявність авто:</span>{' '}
                    {user.hasCar ? 'Так' : 'Ні'}
                  </li>
                  <li>
                    <span className="font-normal">Пріоритети:</span>{' '}
                    {user.priorities || 'Не вказано'}
                  </li>
                  <li>
                    <span className="font-normal">Мови:</span>{' '}
                    {user.languages?.length > 0
                      ? user.languages.join(', ')
                      : 'Не вказано'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TestFormUsersList
