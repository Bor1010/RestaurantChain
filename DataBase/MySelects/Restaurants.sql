
SELECT TOP (1000) r.[RestaurantId]
      ,rt.[Name]
      ,[Code]
      ,[Address]
      ,[City]
      ,[Country]
      ,[ZipCode]
      ,[PhoneNumber]
      ,[Email]
      ,[Website]
      ,[OpeningTime]
      ,[ClosingTime]
      ,[IsActive]
      ,[CreatedAt]
      ,[UpdatedAt]
  FROM [RestaurantChain].[dbo].[Restaurants] r
  INNER JOIN [RestaurantTranslations] rt on r.RestaurantId = rt.RestaurantId and rt.LanguageCode = 'ru'


  --select * from [Restaurants]