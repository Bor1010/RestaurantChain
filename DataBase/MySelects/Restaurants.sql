
SELECT TOP (1000) r.[RestaurantId]
      ,rt.[Name]
      ,r.[Code]
      ,r.[Address]
      ,ctt.[CityName]
      ,r.[Country]
      ,r.[ZipCode]
      ,r.[PhoneNumber]
      ,r.[Email]
      ,r.[Website]
      ,r.[OpeningTime]
      ,r.[ClosingTime]
      ,r.[IsActive]
      ,r.[CreatedAt]
      ,r.[UpdatedAt]
  FROM [RestaurantChain].[dbo].[Restaurants] r
  INNER JOIN [RestaurantTranslations] rt on r.RestaurantId = rt.RestaurantId and rt.LanguageCode = 'ru'

  INNER JOIN Cities ct on ct.CityId = r.CityId
  INNER JOIN [dbo].[CitiesTranslations] ctt on ctt.CityId = ct.CityId and ctt.LanguageCode = rt.LanguageCode


  --select * from [Restaurants]