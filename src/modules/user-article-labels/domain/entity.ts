export class UserArticleLabelEntity {
  constructor(
    public id: string,
    public userId: string,
    public articleId: string,
    public labelId: string,
  ) {}
}
