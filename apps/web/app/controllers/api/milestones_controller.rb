class Api::MilestonesController < ApplicationController
  before_action :set_goal

  def index
    @milestones = @goal.milestones
    @milestones = @milestones.where(status: params[:status]) if params[:status].present?
    render json: @milestones
  end

  def show
    @milestone = @goal.milestones.find_by!(milestone_no: params[:id])
    render json: @milestone
  end

  def create
    # 該当ゴールの現在の最大 milestone_no を取得し、+1 する
    max_milestone_no = @goal.milestones.maximum(:milestone_no) || 0
    milestone_no = max_milestone_no + 1

    @milestone = @goal.milestones.build(milestone_params.merge(milestone_no: milestone_no))

    if @milestone.save
      render json: @milestone, status: :created
    else
      render json: { errors: @milestone.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    @milestone = @goal.milestones.find_by!(milestone_no: params[:id])

    if @milestone.update(milestone_params)
      render json: @milestone
    else
      render json: { errors: @milestone.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @milestone = @goal.milestones.find_by!(milestone_no: params[:id])
    @milestone.destroy
    head :no_content
  end

  private

  def set_goal
    # ログインアカウントが所有するゴールのみを対象とする
    # goal_no を使用して絞り込む
    # routes.rb で resources :goals の下にネストしているため、params[:goal_id] が来る
    @goal = current_account.goals.find_by!(goal_no: params[:goal_id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Goal Not Found' }, status: :not_found
  end

  def milestone_params
    if params.key?(:milestone)
      params.require(:milestone).permit(:title, :description, :status)
    else
      params.permit(:title, :description, :status)
    end
  end
end
